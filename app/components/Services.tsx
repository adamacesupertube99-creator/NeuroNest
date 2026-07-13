export default function Services() {
  const services = [
    {
      icon: "🧠",
      title: "Individual Therapy",
      desc: "Personalized one-on-one sessions tailored to your needs.",
    },
    {
      icon: "👨‍👩‍👧",
      title: "Family & Couples",
      desc: "Strengthen relationships through guided counselling.",
    },
    {
      icon: "📋",
      title: "Psychological Assessments",
      desc: "Evidence-based assessments for better understanding.",
    },
    {
      icon: "💬",
      title: "Online Consultation",
      desc: "Secure virtual sessions from wherever you are.",
    },
    {
      icon: "🌱",
      title: "Stress & Anxiety",
      desc: "Practical strategies for emotional wellbeing and resilience.",
    },
    {
      icon: "📚",
      title: "Workshops",
      desc: "Educational sessions for schools, parents and organizations.",
    },
  ];

  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-5xl font-black text-[#1F2937]">
          Our Services
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-8 text-[#4B5563]">
          Compassionate, evidence-based psychological care for every stage of
          life.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (

            <div
              key={service.title}
              className="rounded-3xl border border-[#D7E7B6] bg-[#F7F8F5] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="text-5xl">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#1F2937]">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-[#4B5563]">
                {service.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
