import AboutIntro from "@/components/About/AboutIntro";
import SkillsMarquee from "@/components/About/SkillsMarquee";
import Principles from "@/components/About/Principles";
import CurrentlySection from "@/components/About/CurrentlySection";
import Footer from "@/components/Home/Footer";

export const metadata = {
  title: "About",
  description: "Learn more about Piyush Sirolia, an AI-powered fullstack developer. Discover my principles, skills, and background.",
  openGraph: {
    title: "About | Piyush Sirolia",
    description: "Learn more about Piyush Sirolia, an AI-powered fullstack developer.",
    url: "https://piyushsirolia.vercel.app/about",
  },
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