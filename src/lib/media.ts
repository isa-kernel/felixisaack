// Adds Cloudinary delivery options: automatic format, automatic quality, capped width.
export const optimizedUrl = (url: string, width = 1600) =>
  url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);