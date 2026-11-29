import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { isBooksPreviewEnabled } from "./books-preview.mjs";

export const BOOKS_DIR = path.join(process.cwd(), "app", "contents", "books");
export const BOOK_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const KINDLE_BOOK_SLUG_PATTERN = /^kindle-[a-z0-9]{10}$/;
const KINDLE_DIR = path.join(process.cwd(), ".local", "books");
const KINDLE_ENTRIES_DIR = path.join(KINDLE_DIR, "entries");
export const KINDLE_COVERS_DIR = path.join(KINDLE_DIR, "covers");
const KINDLE_COVER_PREFIX = "/books/covers/";
const BOOK_FILE_PATTERN = /^(\d{4}-\d{2}-\d{2})-(.+)\.md$/;
const bookCollator = new Intl.Collator("ja", { numeric: true });

function compareTitles(a, b) {
  return bookCollator.compare(a.titleReading, b.titleReading);
}

function readText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function bookLink(value, { local = false } = {}) {
  const link = readText(value);
  if (local && /^\/images\/books\/[a-zA-Z0-9._-]+\.(avif|gif|jpg|jpeg|png|webp)$/i.test(link)) {
    return link;
  }
  if (local && link.startsWith(KINDLE_COVER_PREFIX) && KINDLE_BOOK_SLUG_PATTERN.test(link.slice(KINDLE_COVER_PREFIX.length))) {
    return link;
  }
  if (!link.startsWith("https://")) return "";
  try {
    const url = new URL(link);
    return url.username || url.password ? "" : url.href;
  } catch {
    return "";
  }
}

function readBooksFromDirectory(directory, slugPattern, books) {
  let files;
  try {
    files = readdirSync(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }

  const filenames = files.filter((file) => file.isFile()).map((file) => file.name).sort().reverse();
  for (const filename of filenames) {
    const match = filename.match(BOOK_FILE_PATTERN);
    if (!match) continue;
    const [, date, slug] = match;
    if (!slugPattern.test(slug) || books.has(slug)) continue;

    const { data, content } = matter(readFileSync(path.join(directory, filename), "utf8"));
    const title = readText(data.title);
    if (!title) continue;

    const author = readText(data.author);
    books.set(slug, {
      slug,
      date,
      order: Number.isSafeInteger(data.order) && data.order > 0 ? data.order : Number.MAX_SAFE_INTEGER,
      sample: data.sample === true,
      title,
      titleReading: readText(data.titleReading) || title,
      image: bookLink(data.image, { local: true }),
      sourceUrl: bookLink(data.sourceUrl),
      author,
      authorReading: readText(data.authorReading) || author,
      body: content.trim(),
    });
  }
}

export function getBooks({ includeLocal = false } = {}) {
  const books = new Map();
  readBooksFromDirectory(BOOKS_DIR, BOOK_SLUG_PATTERN, books);
  if (includeLocal && isBooksPreviewEnabled()) {
    readBooksFromDirectory(KINDLE_ENTRIES_DIR, KINDLE_BOOK_SLUG_PATTERN, books);
  }
  return [...books.values()].sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);
}

export function getVisibleBooks(sort, options) {
  const books = getBooks(options).filter((book) => !book.sample);
  if (sort === "title") return books.sort(compareTitles);
  if (sort === "author") {
    return books.sort((a, b) =>
      Number(!a.authorReading) - Number(!b.authorReading) ||
      bookCollator.compare(a.authorReading, b.authorReading) ||
      compareTitles(a, b),
    );
  }
  return books;
}

export function getBook(slug, options) {
  return getBooks(options).find((book) => book.slug === slug) ?? null;
}
