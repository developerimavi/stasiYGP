import Image from "next/image";

/**
 * Article and announcement images are separate tables that differ only in
 * their foreign key, so the gallery takes just the fields it renders and
 * serves both.
 */
type GalleryImageItem = {
  id: string;
  image_url: string;
  caption: string | null;
};

export function Gallery({ images }: { images: GalleryImageItem[] }) {
  if (images.length === 0) return null;

  return (
    <div>
      <h2 className="font-display text-xl text-parish-900">Galeri Foto</h2>
      {/* Bounded box with object-contain rather than a cropped square: posters
          are much taller than they are wide, and object-cover was cutting off
          their lower half. */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((img) => (
          <figure key={img.id} className="group">
            <div className="relative h-[320px] w-full overflow-hidden bg-parish-50 sm:h-[380px]">
              <Image
                src={img.image_url}
                alt={img.caption ?? ""}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(min-width: 640px) 50vw, 100vw"
              />
            </div>
            {img.caption && (
              <figcaption className="mt-2 text-sm text-parish-700/70">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
