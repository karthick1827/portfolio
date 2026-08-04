"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutCard from "@/components/AboutCard";
import SkillsCard from "@/components/SkillsCard";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import ExperienceCard from "@/components/ExperienceCard";
import AchievementsCarousel from "@/components/AchievementsCarousel";
import ContactCard from "@/components/ContactCard";
import Footer from "@/components/Footer";
import RecruiterView from "@/components/RecruiterView";
import { useRecruiterMode } from "@/components/RecruiterModeContext";

export default function Home() {
  const { recruiterMode } = useRecruiterMode();

  return (
    <>
      <Navbar />
      <main className="relative flex-1">
        {recruiterMode ? (
          <RecruiterView />
        ) : (
          <div className="mx-auto max-w-[1800px] px-4 pb-6 pt-24 sm:px-6 lg:px-8">
            {/* Three independent masonry columns, matching the reference
                dashboard: [Hero+Projects] | [Experience] | [About+Skills+Achievements+Contact] */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr_1.6fr] lg:items-start">
              <div className="flex flex-col gap-6">
                <Hero />
                <ProjectsCarousel />
              </div>

              <div className="flex flex-col gap-6">
                <ExperienceCard />
              </div>

              <div className="flex flex-col gap-6">
                <AboutCard />
                <SkillsCard />
                <AchievementsCarousel />
                <ContactCard />
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
