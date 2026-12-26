/**
 * Pulls the video id out of any common YouTube link — watch, youtu.be, shorts,
 * live or embed — or returns null when the text is not a YouTube video.
 */
export function youtubeId(input: string | null | undefined): string | null {
  if (!input) return null;
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m|music)\./, "");
  let id: string | null = null;

  if (host === "youtu.be") {
    id = url.pathname.split("/")[1] ?? null;
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else {
      const m = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?]+)/);
      id = m?.[1] ?? null;
    }
  }

  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

/**
 * Video id plus orientation. Shorts links are vertical; for any other vertical
 * video the admin adds `#vertikal` to the end of the link.
 */
export function youtubeVideo(
  input: string | null | undefined
): { id: string; portrait: boolean } | null {
  const id = youtubeId(input);
  if (!id || !input) return null;
  const portrait = /\/shorts\//.test(input) || /#.*(vertikal|portrait)/i.test(input);
  return { id, portrait };
}
