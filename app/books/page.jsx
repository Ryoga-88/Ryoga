import Link from "next/link";
import BookCard from "app/components/book-card";
import PageTitle from "app/components/page-title";
import { canReadLocalBooks } from "app/lib/books-request";
import { getVisibleBooks } from "app/lib/books.mjs";
import { pageMetadata } from "app/lib/site";

export const metadata = pageMetadata({
  title: "Books",
  description: "花房亮雅の本棚。",
  path: "/books",
});

const SORT_OPTIONS = [
  { value: "registered", label: "登録順", href: "/books" },
  { value: "title", label: "書名順", href: "/books?sort=title" },
  { value: "author", label: "著者名順", href: "/books?sort=author" },
];

export default async function BooksPage({ searchParams }) {
  const { sort } = await searchParams;
  const currentSort = SORT_OPTIONS.find((option) => option.value === sort) ?? SORT_OPTIONS[0];
  const books = getVisibleBooks(currentSort.value, { includeLocal: await canReadLocalBooks() });
  return (
    <div className="mx-auto max-w-page px-4 pt-10 sm:pt-14">
      <PageTitle title="Books" />
      <nav aria-label="本の並び順" className="mb-8 flex flex-wrap gap-2">
        {SORT_OPTIONS.map((option) => (
          <Link
            key={option.value}
            href={option.href}
            scroll={false}
            aria-current={option === currentSort ? "true" : undefined}
            className="rounded-full border border-line px-3.5 py-1.5 text-sm tracking-wide text-muted transition-colors hover:text-ink aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-bg"
          >
            {option.label}
          </Link>
        ))}
      </nav>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6">
        {books.map((book) => (
          <li key={book.slug} className="min-w-0">
            <BookCard book={book} />
          </li>
        ))}
      </ul>
    </div>
  );
}
