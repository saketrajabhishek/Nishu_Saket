import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="story" className="py-24 px-6 text-center bg-[#FFF8F3]">
      <Reveal>
        <h2 className="text-5xl font-[Great_Vibes] text-[#C26A72] mb-16">
          Our Story
        </h2>

        <div className="max-w-md mx-auto space-y-20">
          {/* Story Block 1 */}

          <div>
            <img
              src="/images/image.jpeg"
              className="rounded-2xl shadow-xl w-full transition duration-300 hover:scale-[1.02]"
            />

            <p className="mt-8 text-2xl font-[Lora] leading-10 text-[#5A3B3B]">
              A simple walk together, a quiet promise in every step.
              <br />
              Two hearts discovering that the journey feels right when walked
              hand in hand.
            </p>
          </div>

          {/* Story Block 2 */}

          <div>
            <img
              src="/images/image2.png"
              className="rounded-2xl shadow-xl w-full transition duration-300 hover:scale-[1.02]"
            />

            <p className="mt-8 text-2xl font-[Lora] leading-10 text-[#5A3B3B]">
              Some moments don't need words — just a gentle hold
              <br />
              and the warmth of knowing this is where forever begins.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
