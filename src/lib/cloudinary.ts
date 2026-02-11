const CLOUD_NAME = "dnxxu7u4m";
const BASE = `https://res.cloudinary.com/${CLOUD_NAME}`;

/**
 * Build an optimised Cloudinary image URL.
 * @param path  – public-id path on Cloudinary, e.g. "Home/images/Portfolio/AIWork/ai1"
 * @param opts  – optional width/height for on-the-fly resizing
 */
export function cldImg(
  path: string,
  opts?: { w?: number; h?: number; crop?: string }
): string {
  const transforms = ["f_auto", "q_auto"];
  if (opts?.w) transforms.push(`w_${opts.w}`);
  if (opts?.h) transforms.push(`h_${opts.h}`);
  if (opts?.crop) transforms.push(`c_${opts.crop}`);
  return `${BASE}/image/upload/${transforms.join(",")}/${path}`;
}

/**
 * Build a Cloudinary video URL.
 * @param path  – public-id path, e.g. "Home/images/Portfolio/motiongraphics/mg1"
 */
export function cldVideo(path: string): string {
  return `${BASE}/video/upload/q_auto,a_auto/${path}`;
}

/**
 * Generate a video thumbnail (first frame) as an image.
 */
export function cldVideoThumb(
  path: string,
  opts?: { w?: number; h?: number }
): string {
  const transforms = ["f_auto", "q_auto", "so_0"];
  if (opts?.w) transforms.push(`w_${opts.w}`);
  if (opts?.h) transforms.push(`h_${opts.h}`);
  transforms.push("c_fill");
  return `${BASE}/video/upload/${transforms.join(",")}/${path}`;
}
