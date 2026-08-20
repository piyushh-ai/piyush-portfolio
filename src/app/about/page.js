import AboutIntro from "@/components/About/AboutIntro";
import SkillsMarquee from "@/components/About/SkillsMarquee";
import Principles from "@/components/About/Principles";
import CurrentlySection from "@/components/About/CurrentlySection";
import Footer from "@/components/Home/Footer";

export const metadata = {
  title: "About — Piyush Sirolia",
  description:
    "Full-stack developer and Generative AI enthusiast. How I think, what I build, and what I'm doing right now.",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-black text-white">
      <AboutIntro />
      <SkillsMarquee />
      <Principles />
      <CurrentlySection />
      <Footer />
    </div>
  );
}