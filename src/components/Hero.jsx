import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-24 bg-[#FFF8F3]">
      <Reveal>
        {/* Ganesh Image */}

        <div className="relative flex justify-center mb-8">
          <div className="absolute w-36 h-36 bg-[#FFD27A] rounded-full blur-3xl opacity-40 animate-pulse"></div>

          <img
            src="/images/Ganesh.png"
            alt="Lord Ganesh"
            className="w-24 relative z-10"
          />
        </div>

        {/* Sanskrit Shloka */}

        <p className="text-lg leading-8 text-[#8C3A3A] font-[Lora] mb-10">
          वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
          <br />
          निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
        </p>

        {/* Invitation Intro */}

        <p className="text-xs tracking-[0.25em] text-[#8C3A3A] mb-4 font-semibold">
          TOGETHER WITH THEIR FAMILIES
        </p>

        <p className="text-lg text-[#5A3B3B] font-[Lora] mb-10">
          request the honour of your presence
          <br />
          to bless the sacred union of
        </p>

        {/* Groom */}

        <h1 className="text-5xl font-[Great_Vibes] text-[#C26A72]">
          Saket Abhishek
        </h1>

        <p className="text-sm tracking-wide mt-3 mb-2 text-[#8C3A3A]">SON OF</p>

        <p className="text-lg font-[Lora] leading-relaxed text-[#5A3B3B]">
          Sri. Madhu Kailash Jaiswal
          <br />
          &
          <br />
          Smt. Bobby Jaiswal
        </p>

        {/* Divider */}

        <div className="my-8 text-[#ff0000] text-2xl animate-pulse">♥</div>

        {/* Bride */}

        <h1 className="text-5xl font-[Great_Vibes] text-[#C26A72]">
          Nishu Rani
        </h1>

        <p className="text-sm tracking-wide mt-3 mb-2 text-[#8C3A3A]">
          DAUGHTER OF
        </p>

        <p className="text-lg font-[Lora] leading-relaxed text-[#5A3B3B]">
          Sri. Nilesh Jaiswal
          <br />
          &
          <br />
          Smt. Nitu Jaiswal
        </p>

        {/* Invitation Closing */}

        <p className="mt-10 text-[#8C3A3A] text-lg font-[Lora] leading-relaxed max-w-md">
          Your presence will make this celebration even more joyful and
          memorable.
        </p>

        <p className="mt-2 text-[#8C3A3A] text-lg font-[Lora]">
          Kindly grace the occasion with your blessings.
        </p>

        {/* Wedding Date */}

        <p className="mt-8 text-2xl text-[#C26A72] font-semibold">
          27 April 2026
        </p>
      </Reveal>
    </section>
  );
}
