import { getBooks } from "app/lib/books.mjs";
import { getLocalPosts } from "app/lib/posts";
import { absoluteUrl } from "app/lib/site";

const PAGES = ["/", "/projects", "/blogs", "/photos", "/maps", "/books", "/privacy"];

// Include public pages only; local book previews and external note URLs stay out.
export default function sitemap() {
  return [
    ...PAGES.map((path) => ({ url: absoluteUrl(path) })),
    ...getLocalPosts().map((post) => ({ url: post.url, lastModified: post.date })),
    ...getBooks().filter((book) => !book.sample).map((book) => ({
      url: absoluteUrl(`/books/${book.slug}`),
    })),
  ];
}
