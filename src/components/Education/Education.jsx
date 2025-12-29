import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-5 sm:px-[5vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My academic journey shaped my technical foundation and personal growth.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Center vertical line (only desktop) */}
        <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-white h-full z-0" />

        <div className="flex flex-col gap-16">
          {education.map((edu, index) => {
            const isRight = index % 2 === 0;

            return (
              <div
                key={edu.id}
                className={`relative w-full flex flex-col sm:flex-row items-center`}
              >
                {/* Left Side Card */}
                <div
                  className={`hidden sm:flex w-1/2 justify-${isRight ? "end" : "start"} ${
                    isRight ? "pr-10" : "pl-10"
                  }`}
                >
                  {isRight && <TimelineCard edu={edu} />}
                </div>

                {/* Dot in center (desktop only) */}
                <div className="hidden sm:flex items-center justify-center w-6 h-6 rounded-full bg-purple-500 border-4 border-white absolute left-1/2 transform -translate-x-1/2 z-10" />

                {/* Right Side Card */}
                <div
                  className={`hidden sm:flex w-1/2 justify-${!isRight ? "start" : "end"} ${
                    !isRight ? "pl-10" : "pr-10"
                  }`}
                >
                  {!isRight && <TimelineCard edu={edu} />}
                </div>

                {/* Mobile view — centered full width */}
                <div className="sm:hidden w-full flex justify-center">
                  <TimelineCard edu={edu} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const TimelineCard = ({ edu }) => (
  <div className="bg-gray-900 text-white p-6 border border-white rounded-2xl shadow-lg w-full max-w-md hover:scale-105 transition-transform duration-300">
    <div className="flex items-center space-x-4">
      <img
        src={edu.img}
        alt={edu.school}
        className="w-16 h-16 rounded-md object-cover bg-white"
      />
      <div>
        <h3 className="text-xl font-semibold">{edu.degree}</h3>
        <h4 className="text-sm text-gray-300">{edu.school}</h4>
        <p className="text-sm text-gray-500 mt-1">{edu.date}</p>
      </div>
    </div>
    <p className="mt-4 text-purple-400 font-semibold">Grade: {edu.grade}</p>
    <p className="mt-2 text-gray-400">{edu.desc}</p>
  </div>
);

export default Education;
