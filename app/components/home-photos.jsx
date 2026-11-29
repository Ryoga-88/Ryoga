import Link from "next/link";
import CountryFlag, { resolveCountryCode } from "app/components/country-flag";
import { sortPhotosByCaptureDate } from "app/lib/photo-order.mjs";

const HIGHLIGHT_COUNT = 6;
// UUIDs stay stable when the published images move or are regenerated.
const COVER_PHOTO_IDS = {
  CN: "af742439-6da4-4ed6-8c69-472eac52aeaa", // Shanghai skyline
  EG: "5b471eba-74fa-422c-a4c7-fe9c80f059a4", // Giza pyramids
  IN: "6a4aa5a3-c352-45e4-a5e8-9824dac27a3f", // Taj Mahal
  IT: "434f763c-cb3d-471d-8e70-4955d7e4e1a2", // Colosseum
  KH: "b52af23f-1c69-4f6b-aad0-e4189f5e9397", // Angkor Wat
  KR: "bdf228ef-8eda-40f2-a074-6c298b2b5edc", // Palace
  MY: "f95d791d-bfeb-49f5-bd75-10d15fea005f", // Batu Caves
  PH: "912aa88d-b6ec-4eaf-b394-61384004a6e3", // Cebu beach
  SG: "3e22d5bd-fea9-4faf-a369-761d832d6116", // Marina Bay Sands
  TH: "e1e781c7-39b6-4ad7-9e1b-f7bbf204b3a1", // Reclining Buddha
  TR: "635a0aa3-d515-41aa-8a12-76428f201369", // Cappadocia balloons
  VA: "e793c8cf-d31c-4637-99c4-84545bb7f825", // St. Peter's Basilica
  VN: "d8cef475-33b1-4122-963e-f9821c6de9c6", // Ha Long Bay
};

export default function HomePhotos({ photos }) {
  const ordered = sortPhotosByCaptureDate(photos);
  const countries = new Map();
  // One photo per country, from the six most recently photographed countries.
  for (const photo of [...ordered].reverse()) {
    const key = resolveCountryCode(photo) ?? photo.category;
    if (!countries.has(key)) countries.set(key, []);
    countries.get(key).push(photo);
  }
  const defaultHighlights = sortPhotosByCaptureDate(
    [...countries.values()].slice(0, HIGHLIGHT_COUNT).map((items) =>
      items.find((photo) => photo.favorite === true || photo.favorite === "true") ?? items[0]
    )
  );
  // A cover only replaces the card image and preserves the country order.
  const highlights = defaultHighlights.map((photo) => {
    const code = resolveCountryCode(photo);
    const coverId = COVER_PHOTO_IDS[code];
    const cover = coverId ? countries.get(code).find((item) => item.id === coverId) : null;
    return { photo, cover: cover ?? photo };
  });

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4">
      {highlights.map(({ photo, cover }) => (
        <Link
          key={photo.id}
          href={{ pathname: "/photos", query: { country: photo.category } }}
          aria-label={`${photo.title}の写真を見る`}
          className="group block rounded-lg"
        >
          <div className="aspect-square overflow-hidden rounded-lg bg-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.thumbnail || cover.url}
              alt={[photo.title, cover.locationLabel].filter(Boolean).join("・") + "で撮影した写真"}
              width={cover.width}
              height={cover.height}
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted transition-colors group-hover:text-ink">
            <CountryFlag countryCode={photo.countryCode} category={photo.category} />
            {photo.title}
          </p>
        </Link>
      ))}
    </div>
  );
}
