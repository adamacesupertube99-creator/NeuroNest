import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AssessmentsPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">
        <section className="max-w-6xl mx-auto px-8 py-20 text-center">

          <span className="inline-block rounded-full bg-green-100 text-green-700 px-5 py-2 text-sm font-semibold mb-6">
            Psychological Assessments
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-[#1F2937] leading-tight">
            Evidence-Based <br /> Psychological Assessment
          </h1>

          <p className="mt-8 max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed">
            We use standardized, scientifically validated assessment instruments
            recognized in professional psychological practice. Each evaluation
            is administered and interpreted with clinical expertise, ensuring
            reliable, confidential, and meaningful results tailored to your
            individual needs.
          </p>

          <div className="mt-16 grid md:grid-cols-4 gap-6">

            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="text-3xl mb-3">🧠</div>
              <h3 className="font-semibold text-lg text-[#1F2937]">
                Scientifically Validated
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                Standardized assessment tools backed by psychological research.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-semibold text-lg text-[#1F2937]">
                Standardized Process
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                Every assessment follows a structured and professional
                methodology.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="font-semibold text-lg text-[#1F2937]">
                Confidential
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                Your information and assessment results remain completely
                private.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="text-3xl mb-3">👩‍⚕️</div>
              <h3 className="font-semibold text-lg text-[#1F2937]">
                Expert Interpretation
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                Results are interpreted by a qualified psychologist with
                clinical expertise.
              </p>
            </div>

          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}
