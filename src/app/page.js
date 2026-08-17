import Hero from "@/components/Home/Hero";
import Process from "@/components/Home/Process";

export default function Home() {
  return (
    <div className="">
      <div className="h-[700vh] w-full bg-black text-white">
        <Hero/>
        <Process/>
      </div>
    </div>
  );
}
