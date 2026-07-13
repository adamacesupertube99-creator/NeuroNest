export default function Contact() {
  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

        <div>

          <p className="font-semibold uppercase tracking-widest text-[#5E8126]">
            Contact
          </p>

          <h2 className="mt-4 text-5xl font-black text-[#1F2937]">
            Get in touch
          </h2>

          <p className="mt-6 leading-8 text-lg text-[#4B5563]">
            Ready to begin your mental wellness journey? We'd love to hear from you.
          </p>

          <div className="mt-10 space-y-5 text-lg text-[#1F2937]">

            <p>
              📍 Greater Noida, India
            </p>

            <p>
              📞 +91 8580524876
            </p>

            <p>
              ✉️ help.yourneuronest@gmail.com
            </p>

          </div>

        </div>

        <form className="rounded-3xl bg-[#F7F8F5] p-8 shadow-lg space-y-5">

          <input
            className="w-full rounded-xl border border-[#D7E7B6] p-4 text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#74A12E] focus:outline-none"
            placeholder="Your Name"
          />

          <input
            className="w-full rounded-xl border border-[#D7E7B6] p-4 text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#74A12E] focus:outline-none"
            placeholder="Email"
          />

          <textarea
            rows={5}
            className="w-full rounded-xl border border-[#D7E7B6] p-4 text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#74A12E] focus:outline-none"
            placeholder="Message"
          />

          <button className="rounded-full bg-[#74A12E] px-8 py-4 font-semibold text-white transition hover:bg-[#5E8126]">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}