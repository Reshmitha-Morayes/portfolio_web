import SectionTitle from "./SectionTitle";
import { projects } from "../data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <SectionTitle
        title="Projects"
        subtitle="Some of the projects I've worked on."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="
              bg-slate-800/50
              border
              border-slate-700
              rounded-2xl
              p-6
              hover:border-blue-500
              hover:-translate-y-2
              transition-all
              duration-300
            "
          >
            <h3 className="text-2xl font-semibold mb-3">
              {project.title}
            </h3>

            <p className="text-slate-400 mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="
                    bg-blue-500/10
                    text-blue-300
                    px-3
                    py-1
                    rounded-full
                    text-sm
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                className="flex items-center gap-2"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                className="flex items-center gap-2"
              >
                <FaExternalLinkAlt />
                Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;