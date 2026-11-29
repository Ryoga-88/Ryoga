import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import matter from "gray-matter";
import { BOOKS_DIR, BOOK_SLUG_PATTERN, bookLink, getBook } from "../app/lib/books.mjs";
import { parseBookCoverQuery, searchBookCovers } from "../app/lib/books-cover.mjs";

const usage = `npm run books:add -- --title "本のタイトル" [--author "著者"] [--isbn ISBN]
  [--title-reading "ほんのたいとる"] [--author-reading "ちょしゃ"]
  [--summary "紹介文"] [--slug book-slug] [--image URL] [--source-url URL]`;

function makeSlug({ title, author, isbn }) {
  const normalized = title.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (/^[\x00-\x7F]+$/.test(title) && normalized && normalized.length <= 80) return normalized;
  const id = createHash("sha256").update(JSON.stringify([title, author, isbn])).digest("hex").slice(0, 12);
  return `book-${id}`;
}

async function findCover(query) {
  let covers;
  try {
    covers = await searchBookCovers(query);
  } catch {
    console.warn("Open Libraryに接続できませんでした。表紙はMarkdownに後から指定できます。");
    return null;
  }

  if (covers.length === 1) return covers[0];
  if (covers.length === 0) {
    console.warn("表紙が見つかりませんでした。表紙はMarkdownに後から指定できます。");
    return null;
  }

  console.warn("表紙候補が複数あります。掲載する版のURLをMarkdownの image に指定してください。");
  for (const cover of covers) console.warn(`  ${cover.title} ${cover.author}\n  ${cover.coverUrl}`);
  return null;
}

async function main() {
  const { values } = parseArgs({
    options: {
      title: { type: "string" },
      author: { type: "string" },
      "title-reading": { type: "string" },
      "author-reading": { type: "string" },
      isbn: { type: "string" },
      summary: { type: "string" },
      slug: { type: "string" },
      image: { type: "string" },
      "source-url": { type: "string" },
      help: { type: "boolean" },
    },
  });
  if (values.help) {
    console.log(usage);
    return;
  }

  const query = parseBookCoverQuery(values);
  if (!query) throw new Error("本のタイトルとISBNの形式を確認してください。");
  const slug = values.slug ?? makeSlug(query);
  if (slug.length > 80 || !BOOK_SLUG_PATTERN.test(slug)) {
    throw new Error("slugは80文字以内で、小文字の英数字と区切りのハイフンを使ってください。");
  }
  if (getBook(slug)) throw new Error(`「${slug}」は登録済みです。別のslugを指定してください。`);

  const explicitImage = bookLink(values.image, { local: true });
  const explicitSource = bookLink(values["source-url"]);
  if (values.image !== undefined && !explicitImage) throw new Error("表紙にはHTTPS URLまたは /images/books/ 内の画像を指定してください。");
  if (values["source-url"] !== undefined && !explicitSource) throw new Error("表紙の出典にはHTTPS URLを指定してください。");

  const cover = explicitImage ? null : await findCover(query);
  const image = explicitImage || cover?.coverUrl;
  const sourceUrl = explicitSource || cover?.sourceUrl;
  const author = query.author || cover?.author;
  const titleReading = values["title-reading"]?.trim();
  const authorReading = values["author-reading"]?.trim();
  const frontMatter = { title: query.title };
  if (image) frontMatter.image = image;
  if (sourceUrl) frontMatter.sourceUrl = sourceUrl;
  if (author) frontMatter.author = author;
  if (titleReading) frontMatter.titleReading = titleReading;
  if (authorReading) frontMatter.authorReading = authorReading;
  if (query.isbn) frontMatter.isbn = query.isbn;

  const date = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
  const filename = path.join(BOOKS_DIR, `${date}-${slug}.md`);
  mkdirSync(BOOKS_DIR, { recursive: true });
  writeFileSync(filename, matter.stringify(values.summary?.trim() ?? "", frontMatter), { flag: "wx" });
  console.log(path.relative(process.cwd(), filename));
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
