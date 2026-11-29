export function isBooksPreviewEnabled() {
  return process.env.NODE_ENV === "development" && process.env.BOOKS_PREVIEW === "1";
}

export function isBooksPreviewRequest(headers) {
  if (!isBooksPreviewEnabled()) return false;

  const host = headers.get("host") ?? "";
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host)) return false;
  const forwardedHost = headers.get("x-forwarded-host");
  return !forwardedHost || forwardedHost === host;
}
