import { getProfile, getExperiences, getSkills, getEducations, getProjects, getAchievements, getCertificates } from "@/utils/data-fetch";
import AboutSection from "./components/homepage/about";
import Achievements from "./components/homepage/achievements";
import Certificates from "./components/homepage/certificates";
import ContactSection from "./components/homepage/contact";
import Education from "./components/homepage/education";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import Marquee from "./components/homepage/marquee";
import Projects from "./components/homepage/projects";

export default async function Home() {
  const [profile, experiences, skills, educations, projects, achievements, certificates] =
    await Promise.all([
      getProfile(),
      getExperiences(),
      getSkills(),
      getEducations(),
      getProjects(),
      getAchievements(),
      getCertificates(),
    ]);

  // Only when the profile table is empty. If the database is unreachable the
  // fetchers throw, so visitors never see this during an outage.
  if (!profile) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100 text-center">
        <div>
          <h1 className="tw-text-3xl fw-bold tw-mb-4">Welcome to mrFost!</h1>
          <p>
            Please log in to <a className="text-main-two-600" href="/admin">/admin</a> to set up your profile.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="top">
      <HeroSection
        profile={profile}
        projects={projects}
        skills={skills}
        certificates={certificates}
        achievements={achievements}
      />
      <AboutSection
        profile={profile}
        experiences={experiences}
        skills={skills}
        projects={projects}
      />
      <Marquee text="Experience" />
      <Experience experiences={experiences} />
      <Projects projects={projects} />
      <Achievements achievements={achievements} />
      <Education educations={educations} />
      <Certificates certificates={certificates} />
      <ContactSection profile={profile} />
    </div>
  );
};
