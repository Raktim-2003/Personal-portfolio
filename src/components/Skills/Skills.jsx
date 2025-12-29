import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-16 px-[8vw] md:px-[7vw] lg:px-[15vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">SKILLS</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold max-w-3xl mx-auto">
          A Collection Of My Technical Skills And Expertise Honed Through The
          Various Projects And Experiences
        </p>
      </div>

      {/* Skills Grid */}
      <div className="flex flex-wrap justify-between gap-y-10">
        {SkillsInfo.map((category) => (
          <Tilt
            key={category.title}
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1000}
            scale={1.03}
            transitionSpeed={700}
            gyroscope={true}
            className="w-full sm:w-[48%]"
          >
            <div className="bg-gray-900/70 backdrop-blur-md rounded-2xl border border-[#8245ec44] shadow-[0_0_20px_2px_rgba(130,69,236,0.25)] px-6 py-8 transition-all duration-300 hover:shadow-[0_0_25px_4px_rgba(130,69,236,0.35)]">
              {/* Category Title */}
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-300 text-center mb-6">
                {category.title}
              </h3>

              {/* Skill Items */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-start gap-2 
                      border border-gray-700 rounded-full px-3 py-1.5 
                      bg-white/5 backdrop-blur-sm 
                      transition-all duration-200"
                  >
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                    />
                    <span className="text-xs sm:text-sm text-gray-300 truncate max-w-[6rem]">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Skills;
