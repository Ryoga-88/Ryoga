import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isBooksPreviewRequest } from "app/lib/books-preview.mjs";

export const dynamic = "force-dynamic";
export const metadata = { title: "Books", robots: { index: false, follow: false } };

export default async function BooksLayout({ children }) {
  if (!isBooksPreviewRequest(await headers())) notFound();
  return children;
}
