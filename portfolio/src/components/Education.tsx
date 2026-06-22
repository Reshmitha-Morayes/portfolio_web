import SectionTitle from "./SectionTitle";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <SectionTitle
        title="Education"
        subtitle="My academic background."
      />

      <div
        className="
          bg-slate-800/50
          border
          border-slate-700
          rounded-2xl
          p-8
        "
      >
        <h3 className="text-2xl font-semibold">
          BSc (Hons) Software Engineering
        </h3>

        <p className="text-blue-400 mt-2">
          SLIIT
        </p>

        <p className="text-slate-400 mt-4">
          Currently pursuing a degree in Software
          Engineering with interests in Full-Stack
          Development, Mobile Applications, and AI.
        </p>
      </div>
    </section>
  );
};

export default Education;