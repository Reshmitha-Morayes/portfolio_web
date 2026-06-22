import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto text-center">
        <img
            src={profile}
            alt="Desha"
            className="
                w-40
                h-40
                rounded-full
                object-cover
                mx-auto
                mb-8
                border-4
                border-blue-500
                shadow-lg
            "
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-blue-400 font-medium mb-4"
        >
          Software Engineering Undergraduate
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
        >
          Hi, I'm
          <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Reshmitha Morayes
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto mt-8 text-lg md:text-xl text-slate-400"
        >
          I build modern web applications, iOS apps, and AI-powered
          solutions that transform ideas into real products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mt-10"
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 transition"
          >
            View Projects
          </a>

          <a
            href="/Reshmitha_Morayes_CV.pdf"
            download
            className="border border-white px-6 py-3 rounded-lg"
        >
            Download CV
        </a>

          <a
            href="#contact"
            className="px-8 py-4 rounded-xl border border-slate-600 hover:border-blue-500 transition"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-16 flex justify-center gap-3 flex-wrap"
        >
          <span className="px-4 py-2 bg-slate-800 rounded-full text-sm">
            React
          </span>

          <span className="px-4 py-2 bg-slate-800 rounded-full text-sm">
            TypeScript
          </span>

          <span className="px-4 py-2 bg-slate-800 rounded-full text-sm">
            Node.js
          </span>

          <span className="px-4 py-2 bg-slate-800 rounded-full text-sm">
            SwiftUI
          </span>

          <span className="px-4 py-2 bg-slate-800 rounded-full text-sm">
            AI/ML
          </span>
          <div className="flex justify-center gap-6 mt-10">
            <a
                href="YOUR_GITHUB"
                target="_blank"
            >
                <FaGithub size={28} />
            </a>

            <a
                href="YOUR_LINKEDIN"
                target="_blank"
            >
                <FaLinkedin size={28} />
            </a>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;