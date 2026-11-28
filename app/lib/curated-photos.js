import curated from "app/contents/curated-photos.json";
import { withPhotoCountryTitle } from "scripts/lib/photoCountry.cjs";

export const curatedPhotos = curated.photos.map(withPhotoCountryTitle);
