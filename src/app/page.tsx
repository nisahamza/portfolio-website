import Hero from "@/components/sections/hero";
import Sidebar from "../components/layout/sidebar";
import MobileNavbar from "../components/layout/mobile-navbar";
import Skill from "@/components/sections/skill";
import Contact from "@/components/sections/contact";
import Project from "@/components/sections/project";
import Footer from "@/components/sections/footer";
import ExperienceAchievements from "@/components/sections/learning-journey";

export default function Home() {
  return (
    <main>
      <Sidebar />
      <MobileNavbar />
      <Hero />
      <Skill />
      <Project />
      <ExperienceAchievements />
      <Contact />
      <Footer />
    </main>
  );
}