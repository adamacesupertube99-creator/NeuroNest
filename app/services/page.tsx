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

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-7xl mx-auto px-8 py-20">

          <h1 className="text-6xl font-bold">
            Our Services
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            Evidence-based care designed around your unique needs.
          </p>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-3xl p-8 shadow hover:shadow-xl transition"
              >
                <div className="text-5xl">🧠</div>

                <h2 className="mt-6 text-2xl font-bold">
                  {service.title}
                </h2>

                <p className="mt-4 text-gray-600 leading-7">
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