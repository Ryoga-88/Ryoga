import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import BackLink from "app/components/back-link";
import { canReadLocalBooks } from "app/lib/books-request";
import { getBook } from "app/lib/books.mjs";
import { pageMetadata } from "app/lib/site";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book || book.sample) return { robots: { index: false, follow: false } };

  return pageMetadata({
    title: book.title,
    description: book.author ? `${book.title} / ${book.author}` : book.title,
    path: `/books/${book.slug}`,
  });
}

export default async function BookPage({ params }) {
  const { slug } = await params;
  const includeLocal = await canReadLocalBooks();
  const book = getBook(slug, { includeLocal });
  if (!book || (book.sample && !includeLocal)) notFound();

  return (
    <div className="mx-auto max-w-article px-4 pt-4 sm:pt-8">
      <BackLink fallbackHref="/books" className="-ml-2" />
      <article className="mt-5 sm:mt-7">
        <h1 className="text-[1.6rem] font-bold leading-[1.6] tracking-wide sm:text-[1.85rem]">{book.title}</h1>
        {book.author && <p className="mt-2 text-sm text-muted">{book.author}</p>}
        {book.image && (
          <div className="mt-6 flex items-center justify-center rounded-card bg-tint p-6 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={book.image} alt="" decoding="async" referrerPolicy="no-referrer" className="max-h-64 w-auto max-w-full rounded-[3px] object-contain shadow-md" />
          </div>
        )}
        {book.body && (
          <div className="article-body mt-8">
            <Markdown components={{ h1: ({ node, ...props }) => <h2 {...props} /> }}>{book.body}</Markdown>
          </div>
        )}
      </article>
    </div>
  );
}
