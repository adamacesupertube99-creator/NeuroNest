import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="pt-40 min-h-screen bg-gradient-to-b from-[#F7F8F5] via-[#F9FBF7] to-[#EEF7E3]">

        <section className="max-w-6xl mx-auto px-8 py-20">

          <div className="text-center">

            <span className="inline-block rounded-full bg-[#EAF5D5] px-5 py-2 text-sm font-semibold text-[#5E8126]">
              Contact Us
            </span>

            <h1 className="mt-6 text-5xl md:text-6xl font-black text-[#5E8126]">
              We'd Love to Hear From You
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 text-[#4B5563]">
              Whether you're looking to book a session, ask a question,
              or simply learn more about our services, we're here to help.
            </p>

          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-3">

            <div className="rounded-3xl border border-[#D7E7B6] bg-white p-8 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-4 text-5xl">📞</div>

              <h3 className="text-xl font-bold text-[#1F2937]">
                Phone
              </h3>

              <p className="mt-3 text-[#4B5563]">
                +91 85805 24876
              </p>

            </div>

            <div className="rounded-3xl border border-[#D7E7B6] bg-white p-8 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-4 text-5xl">📧</div>

              <h3 className="text-xl font-bold text-[#1F2937]">
                Email
              </h3>

              <p className="mt-3 text-[#4B5563]">
                help.neuronest@gmail.com
              </p>

            </div>

            <div className="rounded-3xl border border-[#D7E7B6] bg-white p-8 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-4 text-5xl">📷</div>

              <h3 className="text-xl font-bold text-[#1F2937]">
                Instagram
              </h3>

              <p className="mt-3 text-[#4B5563]">
                @your_neuronest
              </p>

            </div>

          </div>

          <div className="mt-24 rounded-[36px] border border-[#D7E7B6] bg-white p-10 shadow-xl">

            <h2 className="mb-8 text-3xl font-black text-[#5E8126]">
              Send Us a Message
            </h2>

            <form className="space-y-6">

              <input
                className="w-full rounded-xl border border-[#D7E7B6] bg-[#FCFDF9] p-4 text-[#1F2937] placeholder:text-[#6B7280] outline-none transition focus:border-[#74A12E] focus:ring-2 focus:ring-[#74A12E]/20"
                placeholder="Full Name"
              />

              <input
                className="w-full rounded-xl border border-[#D7E7B6] bg-[#FCFDF9] p-4 text-[#1F2937] placeholder:text-[#6B7280] outline-none transition focus:border-[#74A12E] focus:ring-2 focus:ring-[#74A12E]/20"
                placeholder="Email Address"
              />

              <input
                className="w-full rounded-xl border border-[#D7E7B6] bg-[#FCFDF9] p-4 text-[#1F2937] placeholder:text-[#6B7280] outline-none transition focus:border-[#74A12E] focus:ring-2 focus:ring-[#74A12E]/20"
                placeholder="Phone Number"
              />

              <textarea
                rows={6}
                className="w-full rounded-xl border border-[#D7E7B6] bg-[#FCFDF9] p-4 text-[#1F2937] placeholder:text-[#6B7280] outline-none transition focus:border-[#74A12E] focus:ring-2 focus:ring-[#74A12E]/20"
                placeholder="How can we help you?"
              />

              <button className="rounded-full bg-[#74A12E] px-8 py-4 font-semibold text-white transition hover:bg-[#5E8126]">
                Send Message
              </button>

            </form>

          </div>

          <div className="mt-24 rounded-[36px] border border-[#D7E7B6] bg-[#EEF7E3] p-12 text-center">

            <h2 className="text-4xl font-black text-[#5E8126]">
              Your Mental Well-being Matters
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#4B5563]">
              Taking the first step can feel difficult, but you don't have to
              do it alone. Whether you're seeking support for yourself or a
              loved one, we're here to listen with compassion, professionalism,
              and care.
            </p>

            <a
              href="/book-session"
              className="mt-10 inline-block rounded-full bg-[#74A12E] px-8 py-4 font-semibold text-white transition hover:bg-[#5E8126]"
            >
              Book Your First Session
            </a>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}