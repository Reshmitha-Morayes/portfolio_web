import SectionTitle from "./SectionTitle";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <SectionTitle
        title="About Me"
        subtitle="A little bit about who I am and what I do."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-2xl font-semibold mb-4">
            Software Engineering Student
          </h3>

          <p className="text-slate-400 leading-relaxed">
            I'm a Software Engineering undergraduate passionate
            about building modern web applications, mobile apps,
            and AI-powered solutions.

            I enjoy transforming ideas into real products using
            technologies like React, Node.js, TypeScript,
            MongoDB, SwiftUI, and Python.
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
          <div className="space-y-4">
            <div>
              <span className="font-semibold">Location</span>
              <p className="text-slate-400">Sri Lanka</p>
            </div>

            <div>
              <span className="font-semibold">Education</span>
              <p className="text-slate-400">
                BSc (Hons) Information Technology Specialization in Software Engineering
              </p>
            </div>

            <div>
              <span className="font-semibold">Focus</span>
              <p className="text-slate-400">
                Full-Stack Development • Mobile Apps • AI
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;