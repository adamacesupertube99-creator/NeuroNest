export default function About() {
  return (
    <section className="bg-[#F7F8F5] py-24 px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <div className="rounded-[32px] border border-[#D7E7B6] bg-gradient-to-br from-[#EEF7E3] via-[#E4F2CE] to-[#D7E7B6] h-[450px] flex flex-col items-center justify-center shadow-2xl">
          <div className="text-8xl">🧠</div>

          <h3 className="mt-8 text-3xl font-black text-[#2F4F16]">
            Compassion.
          </h3>

          <h3 className="text-3xl font-black text-[#74A12E]">
            Growth.
          </h3>

          <h3 className="text-3xl font-black text-[#2F4F16]">
            Healing.
          </h3>
        </div>

        <div>

          <span className="font-bold uppercase tracking-[0.25em] text-[#74A12E]">
            About NeuroNest
          </span>

          <h2 className="mt-5 text-5xl font-black leading-tight">
            <span className="text-[#2F4F16]">
              A safe place
            </span>

            <br />

            <span className="text-[#74A12E]">
              to heal, grow & thrive.
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-[#5E8126]">
            NeuroNest is dedicated to providing compassionate,
            evidence-based psychological care for individuals,
            couples and families. We believe mental healthcare
            should feel approachable, warm and deeply personal.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex items-start gap-4 rounded-2xl bg-[#EEF7E3] p-4">
              <span className="text-2xl">🌿</span>
              <p className="font-medium text-[#2F4F16]">
                Licensed and experienced professionals.
              </p>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-[#EEF7E3] p-4">
              <span className="text-2xl">🧠</span>
              <p className="font-medium text-[#2F4F16]">
                Evidence-based therapy and psychological assessments.
              </p>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-[#EEF7E3] p-4">
              <span className="text-2xl">🤝</span>
              <p className="font-medium text-[#2F4F16]">
                A confidential, welcoming environment where you can feel heard.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}