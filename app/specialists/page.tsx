import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const specialists = [
  {
    name: "Sarah Sigler",
    role: "Founder & Counselling Psychologist",
    featured: true,
    description:
      "Sarah Sigler is the founder of NeuroNest and an experienced Counselling Psychologist dedicated to helping individuals, couples, children, and families navigate life's emotional challenges. Her approach combines empathy, scientific evidence, and personalised care to create a safe space where healing, resilience, and meaningful growth can flourish.",
  },
  {
    name: "Disha Vanvani",
    role: "Counselling Psychologist",
    featured: false,
    description:
      "Disha supports adolescents and young adults experiencing anxiety, stress, relationship concerns, low self-esteem, emotional regulation difficulties, and major life transitions. Her client-centred approach focuses on creating a warm, collaborative, and non-judgmental space for lasting personal growth.",
  },
  {
    name: "Pooja Mishra",
    role: "Counselling Psychologist",
    featured: false,
    description:
      "Pooja works with individuals facing stress, anxiety, emotional regulation difficulties, relationship issues, low self-esteem, and life transitions. She believes therapy is a collaborative journey built on compassion, trust, and practical evidence-based strategies that foster resilience and emotional well-being.",
  },
];

export default function SpecialistsPage() {
  return (
    <>
      <Navbar />

      <main className="pt-36 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-7xl mx-auto px-8 py-16">

          <span className="uppercase tracking-[0.25em] font-bold text-[#74A12E]">
            Meet Our Team
          </span>

          <h1 className="mt-5 text-6xl font-black text-[#1F2937]">
            Our Specialists
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-9 text-[#4B5563]">
            Our psychologists provide compassionate, evidence-based care in a
            safe and confidential environment, helping every client feel heard,
            supported and empowered.
          </p>

          <div className="mt-20 grid gap-10 lg:grid-cols-3">

            {specialists.map((person) => (

              <div
                key={person.name}
                className="overflow-hidden rounded-[32px] border border-[#D7E7B6] bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                {/* Placeholder Avatar */}

                <div className="relative h-[380px] bg-gradient-to-br from-[#EEF7E3] via-white to-[#DCECC5] flex items-center justify-center">

                  {person.featured && (
                    <span className="absolute left-5 top-5 rounded-full bg-[#74A12E] px-4 py-2 text-sm font-semibold text-white shadow-lg">
                      Founder
                    </span>
                  )}

                  <div className="h-44 w-44 rounded-full bg-white border-[6px] border-[#74A12E] shadow-xl flex items-center justify-center">

                    <span className="text-6xl font-black text-[#5E8126]">
                      {person.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>

                  </div>

                </div>

                <div className="p-8">

                  <div className="inline-block rounded-full bg-[#EEF7E3] px-4 py-2 text-sm font-semibold text-[#5E8126]">
                    Licensed Professional
                  </div>

                  <h2 className="mt-5 text-3xl font-black text-[#1F2937]">
                    {person.name}
                  </h2>

                  <p className="mt-2 font-semibold text-[#74A12E]">
                    {person.role}
                  </p>

                  <p className="mt-6 leading-8 text-[#4B5563]">
                    {person.description}
                  </p>

                  <a
                    href="/book-session"
                    className="mt-8 inline-block rounded-full bg-[#74A12E] px-6 py-3 font-semibold text-white transition hover:bg-[#5E8126]"
                  >
                    Book a Session
                  </a>

                </div>

              </div>

            ))}

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}