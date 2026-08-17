import { projects } from "@/data/projects";
import React from "react";

const ProjectHome = () => {

    
  return (
    <div className="py-20 ">
      <div
        style={{
          backgroundImage: "url(/images/project-bg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="w-full h-[calc(100svh-6.75rem)] md:h-[calc(100svh-8.75rem)] lg:h-[80vh]"
      ></div>
    </div>
  );
};

export default ProjectHome;
