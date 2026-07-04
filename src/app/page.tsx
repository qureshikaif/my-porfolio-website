import CertificatesHome from "@/components/CertificatesHome";
import EducationHome from "@/components/EducationHome";
import ExperienceHome from "@/components/ExperienceHome";
import HeroMain from "@/components/HeroMain";
import ProjectsHome from "@/components/ProjectsHome";
import SkillsHome from "@/components/SkillsHome";
import AboutMeHome from "@/components/AboutMeHome";
import GitHubStatsHome from "@/components/GitHubStatsHome";
import ContactHome from "@/components/ContactHome";
import ScrollFloater from "@/components/ScrollFloater";
import { getGitHubData } from "@/lib/github";

export default async function Home() {
  const github = await getGitHubData();

  return (
    <main className="overflow-hidden">
      <ScrollFloater />
      <section data-float-section>
        <HeroMain />
      </section>
      <section data-float-section>
        <AboutMeHome />
      </section>
      <section data-float-section>
        <ProjectsHome />
      </section>
      <section data-float-section>
        <ExperienceHome />
      </section>
      <section data-float-section>
        <SkillsHome />
      </section>
      <section data-float-section>
        <GitHubStatsHome data={github} />
      </section>
      <section data-float-section>
        <EducationHome />
      </section>
      <section data-float-section>
        <CertificatesHome />
      </section>
      <section data-float-section>
        <ContactHome />
      </section>
    </main>
  );
}
