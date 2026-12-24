// Serve cover images at the size they are shown, in a modern format.
// Unsplash images are resized by Unsplash's CDN; local covers have
// pre-built WebP copies (1200px and 600px) next to the original JPG.
export function coverSrc(url: string, width: number): string {
  if (url.startsWith("https://images.unsplash.com/")) {
    const u = new URL(url);
    u.searchParams.set("w", String(width));
    u.searchParams.set("q", "70");
    u.searchParams.set("auto", "format");
    u.searchParams.delete("fm");
    u.searchParams.delete("fit");
    u.searchParams.set("fit", "crop");
    return u.toString();
  }
  if (url.startsWith("/images/posts/") && url.endsWith(".jpg")) {
    return url.replace(/\.jpg$/, width <= 600 ? "-600.webp" : ".webp");
  }
  return url;
}
