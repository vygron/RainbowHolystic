import { youtubeId } from "@/lib/shop/links";

/** Plays YouTube links on the page. Other links, such as Instagram, open in a new tab. */
export function Video({ url, title, className = "" }: { url: string; title: string; className?: string }) {
  const id = youtubeId(url);
  if (!id) return <a href={url} target="_blank" rel="noopener noreferrer" className={`inline-block font-bold underline underline-offset-4 ${className}`}>Watch the video</a>;
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}`}
      title={title}
      loading="lazy"
      allow="encrypted-media; picture-in-picture; fullscreen"
      className={`${url.includes("/shorts/") ? "aspect-[9/16]" : "aspect-video"} w-full rounded-xl bg-black ${className}`}
    />
  );
}
