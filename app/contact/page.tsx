import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">

        <section className="max-w-6xl mx-auto px-8 py-20">

          <div className="text-center">

            <span className="inline-block rounded-full bg-green-100 text-green-700 px-5 py-2 text-sm font-semibold mb-6">
              Contact Us
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-[#1F2937]">
              We'd Love to Hear From You
            </h1>

            <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-600">
              Whether you're looking to book a session, ask a question,
              or simply learn more about our services, we're here to help.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">

            <div className="bg-white rounded-3xl shadow-md p-8 text-center">
              <div className="text-4xl mb-4">📞</div>

              <h3 className="text-xl font-semibold text-[#1F2937]">
                Phone
              </h3>

              <p className="mt-3 text-gray-600">
                +91 85805 24876
              </p>

              {/* ← REPLACE PHONE NUMBER HERE */}
            </div>

            <div className="bg-white rounded-3xl shadow-md p-8 text-center">
              <div className="text-4xl mb-4">📧</div>

              <h3 className="text-xl font-semibold text-[#1F2937]">
                Email
              </h3>

              <p className="mt-3 text-gray-600">
                help.neuronest@gmail.com
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-md p-8 text-center">
              <div className="text-4xl mb-4">📷</div>

              <h3 className="text-xl font-semibold text-[#1F2937]">
                Instagram
              </h3>

              <p className="mt-3 text-gray-600">
                @your_neuronest
              </p>

              {/* ← REPLACE INSTAGRAM HERE */}
            </div>

          </div>

          <div className="mt-24 bg-white rounded-3xl shadow-lg p-10">

            <h2 className="text-3xl font-bold text-[#1F2937] mb-8">
              Send Us a Message
            </h2>

            <form className="space-y-6">

              <input
                className="w-full border rounded-xl p-4"
                placeholder="Full Name"
              />

              <input
                className="w-full border rounded-xl p-4"
                placeholder="Email Address"
              />

              <input
                className="w-full border rounded-xl p-4"
                placeholder="Phone Number"
              />

              <textarea
                rows={6}
                className="w-full border rounded-xl p-4"
                placeholder="How can we help you?"
              />

              <button className="rounded-full bg-green-700 hover:bg-green-800 transition px-8 py-4 text-white font-semibold">
                Send Message
              </button>

            </form>

          </div>

          <div className="mt-24 text-center">

            <h2 className="text-4xl font-bold text-[#1F2937]">
              Your Mental Well-being Matters
            </h2>

            <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-lg">
              Taking the first step can feel difficult, but you don't have to
              do it alone. Reach out today and let's begin your journey toward
              better mental health together.
            </p>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
