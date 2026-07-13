import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-6xl mx-auto px-8 py-20">

          <h1 className="text-6xl font-bold">
            About NeuroNest
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-9">
            NeuroNest provides compassionate, evidence-based psychological
            support in a safe and welcoming environment.
          </p>

          <div className="mt-16 grid md:grid-cols-2 gap-10">

            <div className="rounded-3xl bg-white p-10 shadow">
              <h2 className="text-3xl font-bold">
                Our Mission
              </h2>

              <p className="mt-5 text-gray-600">
                To make quality mental healthcare accessible and personal.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-10 shadow">
              <h2 className="text-3xl font-bold">
                Our Vision
              </h2>

              <p className="mt-5 text-gray-600">
                A future where mental health is treated with the same importance as physical health.
              </p>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
