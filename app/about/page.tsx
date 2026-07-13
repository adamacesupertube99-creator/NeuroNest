import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="pt-40 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-5xl mx-auto px-8 py-20">

          <span className="uppercase tracking-[0.25em] font-bold text-[#74A12E]">
            About Us
          </span>

          <h1 className="mt-5 text-6xl font-black text-[#5E8126]">
            About NeuroNest
          </h1>

          <p className="mt-8 text-xl leading-9 text-[#4B5563]">
            NeuroNest is a Mental Wellness Center dedicated to providing
            compassionate, evidence-based psychological care in a warm,
            welcoming, and confidential environment. We believe every
            individual deserves to be heard, understood, and supported on
            their journey toward emotional well-being.
          </p>

          {/* Mission */}

          <section className="mt-24 rounded-[36px] border border-[#D7E7B6] bg-white p-12 shadow-xl">

            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#74A12E]">
              Our Mission
            </p>

            <h2 className="mt-5 text-4xl font-black text-[#5E8126]">
              Making quality mental healthcare accessible, compassionate,
              and deeply personal.
            </h2>

            <p className="mt-8 text-lg leading-9 text-[#4B5563]">
              Our mission is to empower individuals, couples, children,
              and families by providing evidence-based psychological
              services tailored to their unique needs. We strive to create
              a safe and supportive space where healing, resilience, and
              personal growth can flourish.
            </p>

          </section>

          {/* Vision */}

          <section className="mt-12 rounded-[36px] bg-[#EEF7E3] p-12 border border-[#D7E7B6]">

            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#74A12E]">
              Our Vision
            </p>

            <h2 className="mt-5 text-4xl font-black text-[#5E8126]">
              A world where seeking support is a sign of strength.
            </h2>

            <p className="mt-8 text-lg leading-9 text-[#4B5563]">
              We envision a future where mental health is valued just as
              much as physical health. By fostering awareness,
              accessibility, and compassionate care, we hope to help build
              healthier individuals, stronger relationships, and more
              resilient communities.
            </p>

          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}