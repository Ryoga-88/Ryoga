import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import BookCard from "app/components/book-card";
import HomePhotos from "app/components/home-photos";
import JsonLd from "app/components/json-ld";
import PostCard from "app/components/post-card";
import TravelMapPreview from "app/components/travel-map-preview";
import photoMap from "app/contents/photo-map.json";
// Archived home sections; keep the components and project page for later.
// import ProjectCard from "app/components/project-card";
// import Skills from "app/components/skills";
// import projects from "app/contents/projects/projects";
import { isBooksPreviewEnabled, isBooksPreviewRequest } from "app/lib/books-preview.mjs";
import { getVisibleBooks } from "app/lib/books.mjs";
import { curatedPhotos } from "app/lib/curated-photos";
import { getAllPosts } from "app/lib/posts";
import { PERSON_ID, SITE, absoluteUrl, pageMetadata } from "app/lib/site";
import { buildTravelLog } from "app/lib/travel-log.mjs";
import avatar from "public/images/eyecatch.jpg";

// New note posts appear without a redeploy.
export const revalidate = 3600;

export const metadata = pageMetadata({ path: "/" });

function Section({ id, title, more, children }) {
  return (
    <section aria-labelledby={id} className="mt-20">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id={id} className="text-lg font-bold tracking-wider">
          {title}
        </h2>
        {more && (
          <Link href={more.href} className="text-sm text-muted transition-colors hover:text-ink">
            {more.label} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default async function Home() {
  const posts = (await getAllPosts()).slice(0, 6);
  const travelLog = buildTravelLog(curatedPhotos, photoMap);
  const showBooks = isBooksPreviewEnabled() && isBooksPreviewRequest(await headers());
  const books = showBooks ? getVisibleBooks().slice(0, 6) : [];

  return (
    <div className="mx-auto max-w-page px-4 pt-10 sm:pt-14">
      <section aria-labelledby="profile-name" className="flex flex-col gap-6 sm:flex-row sm:gap-8">
        <Image
          src={avatar}
          alt="花房 亮雅のプロフィール写真"
          width={112}
          height={112}
          preload
          className="size-24 shrink-0 rounded-squircle object-cover sm:size-28"
        />
        <div>
          <h1 id="profile-name" className="text-[1.6rem] font-bold tracking-wider">
            花房 亮雅
          </h1>
          <p className="mt-0.5 text-sm tracking-widest text-muted">{SITE.authorEn}</p>
          <p className="mt-5 leading-[1.95] tracking-[0.03em]">{SITE.bio}</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm">
            <li>
              <a href={SITE.sameAs[0]} rel="me noopener" className="inline-block rounded-full bg-soft px-3.5 py-1.5 transition-colors hover:bg-tint">
                note
              </a>
            </li>
          </ul>
        </div>
      </section>

      {posts.length > 0 && (
        <Section id="blog" title="Blogs" more={{ href: "/blogs", label: "すべての記事" }}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6">
            {posts.map((post) => (
              <PostCard key={post.href} post={post} />
            ))}
          </div>
        </Section>
      )}

      {curatedPhotos.length > 0 && (
        <Section id="photos" title="Photos" more={{ href: "/photos", label: "すべての写真" }}>
          <HomePhotos photos={curatedPhotos} />
        </Section>
      )}

      {travelLog.places.length > 0 && (
        <Section id="maps" title="Maps" more={{ href: "/maps", label: "旅の地図を見る" }}>
          <TravelMapPreview places={travelLog.places} trips={travelLog.trips} years={travelLog.years} />
        </Section>
      )}

      {books.length > 0 && (
        <Section id="books" title="Books" more={{ href: "/books", label: "すべての本" }}>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6">
            {books.map((book) => (
              <li key={book.slug} className="min-w-0">
                <BookCard book={book} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Archived: uncomment these sections and their imports to restore them.
      <Section id="projects" title="Projects" more={{ href: "/projects", label: "すべての制作物" }}>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <Skills />
      </Section>
      */}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl("/"),
          name: SITE.title,
          inLanguage: "ja",
          mainEntity: { "@id": PERSON_ID },
        }}
      />
    </div>
  );
}
