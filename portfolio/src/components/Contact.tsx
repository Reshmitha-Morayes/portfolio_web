import SectionTitle from "./SectionTitle";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <SectionTitle
        title="Contact"
        subtitle="Let's connect and build something great."
      />

      <div className="flex flex-col md:flex-row gap-8 justify-center">
        <a
          href="mailto:reshmithadeshanjali@gmail.com"
          className="flex items-center gap-3 bg-slate-800 p-4 rounded-xl"
        >
          <FaEnvelope />
          Email
        </a>

        <a
          href="YOUR_LINKEDIN"
          target="_blank"
          className="flex items-center gap-3 bg-slate-800 p-4 rounded-xl"
        >
          <FaLinkedin />
          LinkedIn
        </a>

        <a
          href="YOUR_GITHUB"
          target="_blank"
          className="flex items-center gap-3 bg-slate-800 p-4 rounded-xl"
        >
          <FaGithub />
          GitHub
        </a>
      </div>
    </section>
  );
};

export default Contact;