import AboutHome from "@/components/Home/AboutHome";
import Footer from "@/components/Home/Footer";
import Hero from "@/components/Home/Hero";
import Process from "@/components/Home/Process";
import ProjectHome from "@/components/Home/ProjectHome";

export default function Home() {
  return (
    <div className="">
      <div className="w-full bg-black text-white">
        <Hero/>
        <Process/>
        <ProjectHome/>
        <AboutHome/>
        <Footer/>
      </div>
    </div>
  );
}
