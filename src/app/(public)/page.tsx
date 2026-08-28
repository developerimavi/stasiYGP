import { HeroSlider } from "@/components/home/HeroSlider";
import { MassScheduleSection } from "@/components/home/MassScheduleSection";
import { LatestArticlesSection } from "@/components/home/LatestArticlesSection";
import { AnnouncementSection } from "@/components/home/AnnouncementSection";
import { LiturgicalTodayCard } from "@/components/home/LiturgicalTodayCard";
import { WelcomeModal } from "@/components/home/WelcomeModal";
import { OpeningVeil } from "@/components/home/OpeningVeil";
import { TerritoryLogosSection } from "@/components/home/TerritoryLogosSection";
import {
  getHeroSlides,
  getAllMassSchedules,
  getLatestArticles,
  getLatestAnnouncements,
  getWelcomeSlides,
} from "@/lib/queries";
import { getEffectiveToday } from "@/lib/liturgical-effective";

export const revalidate = 300;

export default async function HomePage() {
  const [slides, schedules, articles, announcements, liturgicalDay, welcomeSlides] =
    await Promise.all([
      getHeroSlides(),
      getAllMassSchedules(),
      getLatestArticles(3),
      getLatestAnnouncements(3),
      getEffectiveToday(),
      getWelcomeSlides(),
    ]);

  return (
    <div>
      <OpeningVeil />
      <WelcomeModal slides={welcomeSlides} />

      <HeroSlider slides={slides} />
      {liturgicalDay && <LiturgicalTodayCard day={liturgicalDay} />}
      <MassScheduleSection schedules={schedules} />
      <TerritoryLogosSection />
      <AnnouncementSection announcements={announcements} />
      <LatestArticlesSection articles={articles} />
    </div>
  );
}
