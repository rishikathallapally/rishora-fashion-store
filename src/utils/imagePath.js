function getImagePath(image) {
  if (!image) return "";

  return `${import.meta.env.BASE_URL}${image.replace(/^\/+/, "")}`;
}

export default getImagePath;
