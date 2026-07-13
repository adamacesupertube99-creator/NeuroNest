import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function UnderstandingYourEmotions() {
  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-4xl mx-auto px-8 py-20">

          <span className="inline-block rounded-full bg-green-100 text-green-700 px-4 py-2 text-sm font-semibold">
            Mental Health
          </span>

          <h1 className="mt-6 text-5xl font-bold text-[#1F2937] leading-tight">
            Understanding Your Emotions:
            <br />
            A Guide to Emotional Regulation
          </h1>

          <p className="mt-4 text-gray-500">
            5 min read • NeuroNest
          </p>

          <blockquote className="mt-12 border-l-4 border-[#74A12E] pl-6 italic text-2xl text-gray-700 leading-relaxed">
            "Emotional regulation is not about becoming less emotional. It is about becoming more thoughtful about what our emotions are trying to tell us."
          </blockquote>

          <section className="mt-14 space-y-8 text-lg leading-9 text-gray-700">

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Why Emotions Matter
              </h2>

              <p>
                Every emotion has a purpose. Rather than viewing emotions as
                "good" or "bad", psychology encourages us to understand them as
                valuable signals that provide insight into our experiences,
                relationships and needs.
              </p>

              <p>
                Anger may indicate that a boundary has been crossed. Anxiety may
                alert us to uncertainty or perceived danger. Sadness often
                reflects loss or unmet needs. Even difficult emotions carry
                important information when we choose to listen instead of
                suppressing them.
              </p>

              <p>
                Emotional regulation is not about ignoring feelings. It is about
                understanding them and responding thoughtfully instead of
                reacting impulsively.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Difficult Emotions
              </h2>

              <p>
                Angry • Frustrated • Irritated • Annoyed • Furious • Hurt •
                Rejected • Lonely • Sad • Disappointed • Discouraged • Ashamed •
                Guilty • Embarrassed • Humiliated • Insecure • Worthless •
                Hopeless • Helpless • Overwhelmed • Exhausted • Burnt Out •
                Stressed • Tense • Nervous • Worried • Anxious • Fearful •
                Panicked • Jealous • Envious • Resentful • Bitter • Defensive •
                Confused • Lost • Uncertain • Vulnerable • Neglected •
                Unappreciated • Betrayed • Abandoned • Powerless • Trapped •
                Restless • Numb • Disconnected • Miserable • Grieving •
                Despairing.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Positive Emotions
              </h2>

              <p>
                Joyful • Happy • Content • Excited • Grateful • Hopeful •
                Peaceful • Calm • Proud • Confident • Inspired • Motivated •
                Optimistic • Loved • Accepted • Appreciated • Connected •
                Curious • Playful • Cheerful • Delighted • Enthusiastic •
                Encouraged • Energized • Passionate • Affectionate • Warm •
                Secure • Safe • Relieved • Satisfied • Fulfilled • Accomplished
                • Respected • Valued • Interested • Fascinated • Amused •
                Compassionate • Trusting • Resilient • Empowered • Determined •
                Creative • Balanced • Serene • Thankful • Awe-inspired •
                Comfortable • Free.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
                Final Thoughts
              </h2>

              <p>
                Learning to recognise and name emotions is one of the first
                steps toward emotional well-being. The more aware we become of
                what we are feeling, the better equipped we are to respond with
                resilience, self-awareness and compassion.
              </p>

              <p>
                Emotions are not obstacles to overcome—they are guides that help
                us better understand ourselves and the people around us.
              </p>
            </div>

          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}