export default function FAQ() {
  const faqs = [
    {
      q: "How do I book a session?",
      a: "Choose a therapist, select an available slot and confirm your appointment online.",
    },
    {
      q: "Are online consultations available?",
      a: "Yes. We offer secure online sessions for clients who prefer remote consultations.",
    },
    {
      q: "Is my information confidential?",
      a: "Absolutely. Your privacy and confidentiality are always protected.",
    },
    {
      q: "What age groups do you work with?",
      a: "We provide services for children, adolescents, adults and families.",
    },
  ];

  return (
    <section className="bg-[#F7F8F5] py-24 px-8">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-center text-5xl font-black text-[#1F2937]">
          Frequently Asked Questions
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-8 text-[#4B5563]">
          Find quick answers to some of the most common questions about our services and appointments.
        </p>

        <div className="mt-16 space-y-6">

          {faqs.map((faq) => (

            <div
              key={faq.q}
              className="rounded-3xl border border-[#D7E7B6] bg-white p-8 shadow-sm transition duration-300 hover:shadow-lg"
            >

              <h3 className="text-xl font-bold text-[#1F2937]">
                {faq.q}
              </h3>

              <p className="mt-3 leading-7 text-[#4B5563]">
                {faq.a}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}