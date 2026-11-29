function withPhotoCountryTitle(photo) {
  const country = photo.countryCode || photo.category;
  if (country === "EG" || country === "Egypt") return { ...photo, title: "エジプト" };
  return photo;
}

module.exports = { withPhotoCountryTitle };
