import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { SiteContainer } from "@/components/ui/SiteContainer";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ParishMap, mapsLink } from "@/components/ParishMap";
import { RichTextContent } from "@/components/ui/RichTextContent";
import { HistoryPhotoSlider } from "@/components/profil/HistoryPhotoSlider";
import { getParishProfile } from "@/lib/queries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profil Paroki — Paroki Santo Yohanes Gabriel Perboyre",
};

export const revalidate = 300;

export default async function ProfilPage() {
  const profile = await getParishProfile();

  if (!profile) return null;

  // Eight fixed columns rather than a child table; drop the empty ones so the
  // slider only shows pages that have actually been uploaded.
  const historyPhotos = [
    profile.history_photo_1,
    profile.history_photo_2,
    profile.history_photo_3,
    profile.history_photo_4,
    profile.history_photo_5,
    profile.history_photo_6,
    profile.history_photo_7,
    profile.history_photo_8,
  ].filter((u): u is string => Boolean(u));

  return (
    <SiteContainer className="py-16">
      <SectionHeading
        eyebrow="Tentang Kami"
        title={profile.stasi_name}
        description={profile.paroki_name ?? undefined}
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          {profile.about_saint && (
            <div>
              <h2 className="font-display text-xl text-parish-900">
                Tentang Santo Pelindung
              </h2>
              <RichTextContent
                html={profile.about_saint}
                className="mt-4 text-base text-parish-800/90"
              />
            </div>
          )}

          {profile.vision && (
            <div>
              <h2 className="font-display text-xl text-parish-900">Visi</h2>
              <RichTextContent
                html={profile.vision}
                className="mt-4 text-base text-parish-800/90"
              />
            </div>
          )}

          {profile.mission && (
            <div>
              <h2 className="font-display text-xl text-parish-900">Misi</h2>
              <RichTextContent
                html={profile.mission}
                className="mt-4 text-base text-parish-800/90"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Button href="/profil/sejarah" variant="outline" size="sm">
              Sejarah Paroki
            </Button>
            <Button href="/profil/pastor" variant="outline" size="sm">
              Para Pastor
            </Button>
            <Button href="/organisasi" variant="outline" size="sm">
              Struktur Organisasi
            </Button>
          </div>
        </div>

        <div className="h-fit space-y-6">
          {historyPhotos.length > 0 && (
            <Card className="p-6">
              <HistoryPhotoSlider photos={historyPhotos} />
            </Card>
          )}

          <Card className="space-y-4 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-600">
              Kontak & Alamat
            </h3>
            <div className="flex items-start gap-2 text-sm leading-[1.6] text-parish-800">
              <MapPin size={16} className="mt-[calc((1lh-16px)/2)] shrink-0 text-parish-500" />
              <RichTextContent html={profile.address} className="rich-text-compact" />
            </div>
            {profile.phone1 && (
              <p className="flex items-center gap-2 text-sm text-parish-800">
                <Phone size={16} className="shrink-0 text-parish-500" />
                {profile.phone1}
              </p>
            )}
            {profile.email && (
              <p className="flex items-center gap-2 text-sm text-parish-800">
                <Mail size={16} className="shrink-0 text-parish-500" />
                {profile.email}
              </p>
            )}
            {profile.office_hours && (
              <div className="flex items-start gap-2 text-sm leading-[1.6] text-parish-800">
                <Clock size={16} className="mt-[calc((1lh-16px)/2)] shrink-0 text-parish-500" />
                <RichTextContent html={profile.office_hours} className="rich-text-compact" />
              </div>
            )}

            <div className="space-y-3 pt-2">
              <ParishMap
                src={profile.map_embed_url}
                title={`Lokasi ${profile.stasi_name}`}
              />
              <a
                href={mapsLink(profile.map_embed_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-parish-600 hover:text-parish-700"
              >
                Buka di Google Maps
                <ExternalLink size={13} />
              </a>
            </div>
          </Card>
        </div>
      </div>
    </SiteContainer>
  );
}
