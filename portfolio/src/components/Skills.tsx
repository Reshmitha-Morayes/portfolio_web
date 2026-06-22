import SectionTitle from "./SectionTitle";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
} from "react-icons/fa";

import {
  SiTypescript,
  SiMongodb,
  SiSwift,
  SiTailwindcss,
  SiMysql,
  SiFirebase,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    icon: <FaReact size={40} />,
  },
  {
    name: "TypeScript",
    icon: <SiTypescript size={40} />,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs size={40} />,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb size={40} />,
  },
  {
    name: "SwiftUI",
    icon: <SiSwift size={40} />,
  },
  {
    name: "Python",
    icon: <FaPython size={40} />,
  },
  {
    name: "Git",
    icon: <FaGitAlt size={40} />,
  },
  {
    name: "GitHub",
    icon: <FaGithub size={40} />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss size={40} />,
  },
  {
    name: "Express.js",
    icon: <FaNodeJs size={40} />,
  },
  {
    name: "MySQL",
    icon: <SiMysql size={40} />,
  },
  {
    name: "Firebase",
    icon: <SiFirebase size={40} />,
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <SectionTitle
        title="Skills"
        subtitle="Technologies I use to build modern applications."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="
              bg-slate-800/50
              border border-slate-700
              rounded-2xl
              p-6
              flex
              flex-col
              items-center
              gap-4
              hover:-translate-y-2
              hover:border-blue-500
              transition-all
              duration-300
            "
          >
            {skill.icon}

            <h3 className="font-medium">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;