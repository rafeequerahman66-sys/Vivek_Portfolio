import { type Video, watchUrl } from "@/data/videos";

/** A plain YouTube link. VideoDialog upgrades it to an in-page player when embedding is allowed. */
export function VideoLink({ video, ...props }: { video: Omit<Video, "still"> } & React.ComponentProps<"a">) {
  return (
    <a
      {...props}
      href={watchUrl(video)}
      target="_blank"
      rel="noopener noreferrer"
      data-video={video.embed === false ? undefined : video.id}
      data-start={video.start}
      data-title={video.title}
    />
  );
}
