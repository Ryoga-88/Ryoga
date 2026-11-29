import Link from "next/link";
import CardPreview from "app/components/card-preview";

export default function BookCard({ book, headingLevel: Heading = "h2" }) {
  const { slug, title, image, author } = book;

  return (
    <Link href={`/books/${slug}`} className="group block rounded-card">
      <CardPreview>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-[76%] w-auto max-w-[65%] rounded-[3px] object-contain shadow-[0_6px_14px_-5px_rgba(0,0,0,0.32)] transition-transform duration-[400ms] group-hover:-translate-y-[3px] motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-[76%] max-w-[65%] aspect-[2/3] items-center overflow-hidden rounded-r-[3px] border-l-[3px] border-tint-strong bg-paper px-2 shadow-sm transition-transform duration-[400ms] group-hover:-translate-y-[3px] motion-reduce:transform-none">
            <span className="line-clamp-4 break-words font-serif text-[0.7rem] font-medium sm:text-xs">{title}</span>
          </div>
        )}
      </CardPreview>
      <Heading className="mt-3 line-clamp-2 break-words text-[0.98rem] font-medium leading-[1.7] tracking-wide sm:text-[1.06rem]">
        {title}
      </Heading>
      {author && <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{author}</p>}
    </Link>
  );
}
