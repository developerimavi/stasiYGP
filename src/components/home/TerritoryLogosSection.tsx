import Image from "next/image";
import Link from "next/link";
import { RevealItem } from "@/components/ui/PageSection";

/**
 * The seven wilayah crests. These are static brand assets rather than CMS
 * data, so they live in /public and are matched to a wilayah by slug.
 */
const TERRITORIES = [
  { slug: "santo-edmund", name: "Santo Edmund" },
  { slug: "santo-fransiskus-xaverius", name: "Santo Fransiskus Xaverius" },
  { slug: "santo-hieronimus", name: "Santo Hieronimus" },
  { slug: "santa-felisitas", name: "Santa Felisitas" },
  { slug: "santa-veronica", name: "Santa Veronica" },
  { slug: "santa-maria-medali-wasiat", name: "Santa Maria Medali Wasiat" },
  { slug: "santa-maria-ratu-rosari", name: "Santa Maria Ratu Rosari" },
];

export function TerritoryLogosSection() {
  return (
    <section className="bg-cream-200/60 px-6 py-16 text-parish-900 sm:px-10 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-[1240px]">
        <div
          className="reveal flex flex-col justify-between gap-6 border-b border-parish-200/60 pb-10 sm:flex-row sm:items-end sm:gap-14"
          data-reveal-i={0}
        >
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-[52px] bg-gold-600" />
              <span className="text-[10px] uppercase tracking-[.34em] text-parish-700/60">
                Struktur Teritorial
              </span>
            </div>
            <h2 className="m-0 max-w-[18ch] font-display text-[clamp(28px,4vw,52px)] leading-[1.05] tracking-[-.015em]">
              Wilayah Paroki St. Yohanes Gabriel Perboyre
            </h2>
          </div>
          <p className="m-0 max-w-[32ch] text-sm leading-[1.8] text-parish-700/70">
            Tujuh wilayah yang menaungi lingkungan-lingkungan umat paroki.
          </p>
        </div>

        {/* Seven across on wide screens so the row reads as one band; the
            square tiles keep every crest the same size despite differing
            source proportions. */}
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-7">
          {TERRITORIES.map((t, i) => (
            <RevealItem key={t.slug} i={i + 1}>
              <Link href="/wilayah" className="group block text-center">
                <div className="relative aspect-square w-full overflow-hidden border border-parish-200/70 bg-white transition-colors duration-300 group-hover:border-gold-600">
                  <Image
                    src={`/wilayah/${t.slug}.jpg`}
                    alt={`Logo Wilayah ${t.name}`}
                    fill
                    className="object-contain p-3 transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    sizes="(min-width: 1024px) 160px, (min-width: 640px) 25vw, 50vw"
                  />
                </div>
                <p className="mt-3 text-[11px] leading-snug text-parish-800 transition-colors duration-300 group-hover:text-parish-600">
                  {t.name}
                </p>
                <span className="mt-1.5 inline-block text-[10px] uppercase tracking-[.16em] text-gold-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Lihat Detail →
                </span>
              </Link>
            </RevealItem>
          ))}
        </div>
      </div>
    </section>
  );
}
