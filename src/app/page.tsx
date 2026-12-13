import Hero from "@/components/sections/hero";
import Sidebar from "../components/layout/sidebar";
import MobileNavbar from "../components/layout/mobileNavbar";
import Skill from "@/components/sections/skill";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <main>
      <Sidebar />
      <MobileNavbar />
      <Hero />
      <Skill />
      <Contact />
    </main>
  );
}