import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function HealthyBoundariesPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-4xl mx-auto px-8 py-20">

          <span className="inline-block rounded-full bg-green-100 text-green-700 px-4 py-2 text-sm font-semibold">
            Relationships
          </span>

          <h1 className="mt-6 text-5xl font-bold text-[#1F2937] leading-tight">
            Why Healthy Boundaries Strengthen Relationships
          </h1>

          <p className="mt-4 text-gray-500">
            8 min read • NeuroNest
          </p>

          <blockquote className="mt-12 border-l-4 border-[#74A12E] pl-6 italic text-2xl text-gray-700 leading-relaxed">
            "Boundaries do not reduce love. They make love more sustainable."
          </blockquote>

          <section className="mt-14 space-y-10 text-lg leading-9 text-gray-700">

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Why Do So Many People Struggle to Set Boundaries?
              </h2>

              <p>
                Healthy boundaries are essential for emotional well-being, yet
                many people find them difficult to establish. Often, this
                struggle begins early in life, where being "good" is associated
                with always helping others, never saying no, and avoiding
                disappointment at all costs.
              </p>

              <p>
                In many families and cultures, self-sacrifice is praised.
                Over time, people begin to believe that everyone else's comfort
                is their responsibility, while their own needs should come
                last.
              </p>
            </div>

            <div className="rounded-2xl bg-[#DCECC5] p-8">
              <h3 className="text-2xl font-bold text-[#1F2937] mb-4">
                Common Beliefs
              </h3>

              <ul className="list-disc ml-6 space-y-2">
                <li>I should always be available.</li>
                <li>I should handle everything myself.</li>
                <li>Everyone else's comfort is my responsibility.</li>
                <li>If I say no, people will think I'm selfish.</li>
                <li>Good parents and partners always adjust.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                When Caregiving Becomes Identity
              </h2>

              <p>
                Parents often say things like, "My child won't eat unless I feed
                them," or "Nobody can do things properly except me." While these
                statements are usually spoken with love, they may also reflect a
                deeper need to feel indispensable.
              </p>

              <p>
                A parent's role is not to remain indispensable forever. Success
                in parenting is measured by helping children become independent,
                responsible and confident adults.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Independence Is Built Through Practice
              </h2>

              <p>
                Children develop confidence through experience. Giving them
                age-appropriate responsibilities teaches competence,
                resilience and problem-solving skills.
              </p>

              <ul className="list-disc ml-6 space-y-2 mt-5">
                <li>Carry their own school bag.</li>
                <li>Organize their belongings.</li>
                <li>Help with household chores.</li>
                <li>Participate in meal preparation.</li>
                <li>Make age-appropriate decisions.</li>
                <li>Learn practical life skills.</li>
              </ul>

              <p className="mt-6">
                Mistakes are not signs of failure—they are evidence of learning.
                Confidence grows through repetition, not perfection.
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#74A12E] bg-white shadow-lg p-8">
              <h3 className="text-2xl font-bold text-[#1F2937] mb-4">
                Healthy Families Share Responsibility
              </h3>

              <p>
                A peaceful family is not one where one person carries every
                responsibility. It is one where every member contributes,
                communicates respectfully and accepts responsibility for their
                own actions.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Final Thoughts
              </h2>

              <p>
                Healthy boundaries are not walls that keep people out. They are
                guidelines that protect relationships, reduce resentment and
                encourage mutual respect.
              </p>

              <p>
                Setting boundaries is not an act of selfishness. It is an act of
                self-respect that allows love, trust and healthy relationships
                to flourish over time.
              </p>
            </div>

          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}