const LIBRARY = "https://openlibrary.org";
const COVERS = "https://covers.openlibrary.org";
const MAX_COVERS = 4;
const WORK_FIELDS = "key,title,author_name,cover_i";
const EDITION_FIELDS = "editions,editions.key,editions.title,editions.language,editions.cover_i";

function normalizeIsbn(value) {
  const isbn = value.normalize("NFKC").replace(/[\s-]/g, "").toUpperCase();
  if (/^\d{9}[0-9X]$/.test(isbn)) {
    const total = [...isbn].reduce((sum, digit, index) => sum + (digit === "X" ? 10 : Number(digit)) * (10 - index), 0);
    return total % 11 === 0 ? isbn : "";
  }
  if (/^97[89]\d{10}$/.test(isbn)) {
    const total = [...isbn].reduce((sum, digit, index) => sum + Number(digit) * (index % 2 ? 3 : 1), 0);
    return total % 10 === 0 ? isbn : "";
  }
  return "";
}

export function parseBookCoverQuery(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const { title, author = "", isbn = "" } = body;
  if (typeof title !== "string" || typeof author !== "string" || typeof isbn !== "string") return null;
  const fields = { title: title.trim(), author: author.trim(), isbn: normalizeIsbn(isbn) };
  if (!fields.title || fields.title.length > 200 || fields.author.length > 140 || isbn.length > 32) return null;
  return isbn.trim() && !fields.isbn ? null : fields;
}

async function fetchLibrary(path, params) {
  const url = new URL(path, LIBRARY);
  url.search = new URLSearchParams(params).toString();
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Open Library request failed");
  const data = await response.json();
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid Open Library response");
  return data;
}

function coverFromEdition(cover) {
  if (typeof cover !== "string") return "";
  try {
    const url = new URL(cover);
    if (url.hostname !== "covers.openlibrary.org" || url.port || url.username || url.password) return "";
    if (!/^\/b\/(?:id\/\d+|isbn\/[\dX]+|olid\/OL\d+M)-[SML]\.jpg$/i.test(url.pathname)) return "";
    return new URL(`${url.pathname}?default=false`, COVERS).href;
  } catch {
    return "";
  }
}

function comparableText(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

async function lookupByIsbn({ isbn }) {
  const isbnKey = `ISBN:${isbn}`;
  const data = await fetchLibrary("/api/books", { bibkeys: isbnKey, format: "json", jscmd: "data" });
  const edition = data[isbnKey];
  if (typeof edition?.title !== "string") return [];
  const coverUrl = coverFromEdition(edition.cover?.medium || edition.cover?.large || edition.cover?.small);
  if (!coverUrl) return [];

  const author = Array.isArray(edition.authors)
    ? edition.authors.map((entry) => entry?.name).filter((name) => typeof name === "string").join("、")
    : "";
  return [{ title: edition.title, author, isbn, coverUrl, sourceUrl: `${LIBRARY}/isbn/${isbn}` }];
}

export async function searchBookCovers(query) {
  if (query.isbn) return lookupByIsbn(query);
  const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(query.title);
  const params = { title: query.title, fields: japanese ? `${WORK_FIELDS},${EDITION_FIELDS}` : WORK_FIELDS, limit: "12" };
  if (query.author) params.author = query.author;
  if (japanese) params.lang = "ja";
  const { docs } = await fetchLibrary("/search.json", params);
  if (!Array.isArray(docs)) throw new Error("Invalid Open Library search response");

  const titleQuery = comparableText(query.title);
  const authorQuery = comparableText(query.author);
  const exact = new Map();
  const withSubtitle = new Map();
  for (const book of docs) {
    if (typeof book?.title !== "string" || !/^\/works\/OL\d+W$/.test(book.key)) continue;
    const title = comparableText(book.title);
    const mainTitle = comparableText(book.title.split(/[:：]/)[0]);
    if (!titleQuery || (title !== titleQuery && mainTitle !== titleQuery)) continue;
    const candidates = title === titleQuery ? exact : withSubtitle;
    const author = Array.isArray(book.author_name) ? book.author_name.find((name) => typeof name === "string") ?? "" : "";
    if (authorQuery && !comparableText(author).includes(authorQuery)) continue;

    // The cover on a work can belong to a translation. Use a Japanese edition for Japanese titles.
    const editions = Array.isArray(book.editions?.docs) ? book.editions.docs : [];
    const records = japanese
      ? editions.filter((edition) => Array.isArray(edition?.language) && edition.language.includes("jpn") && /^\/books\/OL\d+M$/.test(edition.key))
      : [book];
    for (const record of records) {
      if (!Number.isSafeInteger(record.cover_i) || record.cover_i <= 0 || typeof record.title !== "string") continue;
      candidates.set(record.cover_i, {
        title: record.title,
        author,
        isbn: "",
        coverUrl: `${COVERS}/b/id/${record.cover_i}-M.jpg?default=false`,
        sourceUrl: `${LIBRARY}${record.key}`,
      });
    }
  }
  return [...(exact.size ? exact : withSubtitle).values()].slice(0, MAX_COVERS);
}
