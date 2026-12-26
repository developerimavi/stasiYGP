"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shows the video's cover image with the site's own play button, and only loads
 * YouTube's player once it is clicked. Until then none of YouTube's channel
 * name, title bar or "Watch on YouTube" chrome is on screen, and the modal
 * opens without pulling in the player.
 */
export function YouTubeFacade({
  id,
  title,
  portrait = false,
}: {
  id: string;
  title: string;
  portrait?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [cover, setCover] = useState("maxresdefault");

  const frame = cn(
    "relative overflow-hidden bg-black",
    portrait
      ? "mx-auto aspect-[9/16] h-[min(68vh,540px)]"
      : "aspect-video w-full"
  );

  if (playing) {
    return (
      <div className={frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&iv_load_policy=3&modestbranding=1`}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Putar video: ${title}`}
      className={cn(frame, "group block cursor-pointer")}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${id}/${cover}.jpg`}
        alt=""
        // Not every video has a full-size cover; fall back to one that always exists.
        onError={() => cover !== "hqdefault" && setCover("hqdefault")}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/10" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-parish-600 text-white shadow-lg ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
        <Play size={30} fill="currentColor" className="ml-1" />
      </span>
    </button>
  );
}
