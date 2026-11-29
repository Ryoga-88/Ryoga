import { headers } from "next/headers";
import { isBooksPreviewEnabled, isBooksPreviewRequest } from "./books-preview.mjs";

export async function canReadLocalBooks() {
  return isBooksPreviewEnabled() && isBooksPreviewRequest(await headers());
}
