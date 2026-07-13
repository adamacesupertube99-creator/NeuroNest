import Link from "next/link";

export default function Hero() {
  return (
<section className="relative overflow-hidden bg-[#F8F9F5] pt-24">
  
      {/* Soft Background */}
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-[#DDECC2] blur-[160px] opacity-60" />
      <div className="absolute right-0 top-32 h-[420px] w-[420px] rounded-full bg-[#EEF7E3] blur-[150px] opacity-80" />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-20 px-8 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <span className="inline-flex items-center rounded-full border border-[#D7E7B6] bg-white px-5 py-2 text-sm font-semibold text-[#628B24] shadow-sm">
            Psychological Wellness Centre
          </span>

          <h1 className="mt-8 text-6xl font-black leading-[1.05] tracking-tight text-[#1F2937] md:text-7xl">
            Helping you
            <br />

            <span className="text-[#74A12E]">
              heal,
            </span>{" "}
            grow,
            <br />
            and thrive.
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-[#55606A]">
            Compassionate, evidence-based psychological care for
            individuals, couples, children and families.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/book-session"
              className="rounded-full bg-[#74A12E] px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#628B24]"
            >
              Book a Session
            </Link>

            <Link
              href="/specialists"
              className="rounded-full border border-[#D7E7B6] bg-white px-8 py-4 font-semibold text-[#2F4F16] transition hover:bg-[#EEF7E3]"
            >
              Meet Our Team
            </Link>

          </div>

          <div className="mt-12 flex flex-wrap gap-3">

            <div className="rounded-full border border-[#D7E7B6] bg-white px-5 py-3 text-sm font-semibold text-[#2F4F16] shadow-sm">
              Anxiety
            </div>

            <div className="rounded-full border border-[#D7E7B6] bg-white px-5 py-3 text-sm font-semibold text-[#2F4F16] shadow-sm">
              Depression
            </div>

            <div className="rounded-full border border-[#D7E7B6] bg-white px-5 py-3 text-sm font-semibold text-[#2F4F16] shadow-sm">
              Relationships
            </div>

            <div className="rounded-full border border-[#D7E7B6] bg-white px-5 py-3 text-sm font-semibold text-[#2F4F16] shadow-sm">
              Child Therapy
            </div>

            <div className="rounded-full border border-[#D7E7B6] bg-white px-5 py-3 text-sm font-semibold text-[#2F4F16] shadow-sm">
              Assessments
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex justify-center">

          <div className="relative">

            <div className="h-[620px] w-[470px] overflow-hidden rounded-[42px] border border-[#D7E7B6] bg-white shadow-[0_35px_80px_rgba(0,0,0,0.12)]">

              {/* REPLACE THIS EMOJI WITH SARAH'S PHOTO */}
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#EEF7E3] to-[#DCECC5]">

                <div className="text-center">

                  <div className="text-[140px]">
                    🧠
                  </div>

                  <h2 className="mt-6 text-3xl font-black text-[#1F2937]">
                    NeuroNest
                  </h2>

                  <p className="mt-2 text-[#5E8126]">
                    Professional Psychological Care
                  </p>

                </div>

              </div>

            </div>

            {/* Floating Cards */}

            <div className="absolute -left-10 top-16 rounded-2xl border border-[#D7E7B6] bg-white px-6 py-4 shadow-xl">

              <div className="text-sm font-semibold text-[#74A12E]">
                ✓ Evidence-Based
              </div>

            </div>

            <div className="absolute -right-8 bottom-24 rounded-2xl border border-[#D7E7B6] bg-white px-6 py-4 shadow-xl">

              <div className="text-sm font-semibold text-[#74A12E]">
                🔒 Confidential Care
              </div>

            </div>

            <div className="absolute left-12 bottom-10 rounded-2xl border border-[#D7E7B6] bg-white px-6 py-4 shadow-xl">

              <div className="text-sm font-semibold text-[#74A12E]">
                ❤️ Client-Centred Therapy
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}