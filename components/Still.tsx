import Image from "next/image";
import { stillUrl, type Video } from "@/data/videos";

/** Frame from the film itself, cropped past any letterbox bars. Fills its positioned parent. */
export function Still({ video, sizes, drift = false }: { video: Video; sizes: string; drift?: boolean }) {
  return (
    <div className="absolute inset-0" style={{ transform: `scale(${video.zoom ?? 1})`, transformOrigin: `${video.focus ?? 50}% 50%` }}>
      <div className={`absolute inset-0 ${drift ? "drift" : ""}`}>
        <Image src={stillUrl(video)} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: `${video.focus ?? 50}% 50%` }} />
      </div>
    </div>
  );
}
