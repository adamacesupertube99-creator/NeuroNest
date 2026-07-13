import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    title: "Individual Therapy",
    desc: "Personalized one-on-one therapy sessions tailored to your needs.",
  },
  {
    title: "Couples Counselling",
    desc: "Helping partners strengthen communication and relationships.",
  },
  {
    title: "Child & Adolescent Therapy",
    desc: "Support for emotional, behavioural and developmental challenges.",
  },
  {
    title: "Family Therapy",
    desc: "Guided sessions to improve family relationships and wellbeing.",
  },
  {
    title: "Psychological Assessments",
    desc: "Professional evaluations using evidence-based methods.",
  },
  {
    title: "Workshops",
    desc: "Mental health workshops for schools, colleges and workplaces.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="pt-40 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-7xl mx-auto px-8 py-20">

          <h1 className="text-6xl font-black text-[#1F2937]">
            Our Services
          </h1>

          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#4B5563]">
            Evidence-based care designed around your unique needs.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-3xl border border-[#D7E7B6] bg-white p-8 shadow transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="text-5xl">
                  🧠
                </div>

                <h2 className="mt-6 text-2xl font-bold text-[#1F2937]">
                  {service.title}
                </h2>

                <p className="mt-4 leading-7 text-[#4B5563]">
                  {service.desc}
                </p>

              </div>
            ))}

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
