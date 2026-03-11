import { useEffect, useState } from "react";

export default function Countdown() {
  const weddingDate = new Date("2026-04-27T19:00:00");

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      let diff = weddingDate - now;

      if (diff <= 0) {
        clearInterval(interval);
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
      const minutes = Math.floor(diff / (1000 * 60)) % 60;
      const seconds = Math.floor(diff / 1000) % 60;

      setTime({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 text-center">
      <h2 className="text-5xl font-[Great_Vibes] text-[#C97B84] mb-10">
        Countdown to Forever ❤️ ∞
      </h2>

      <div className="flex justify-center gap-6 text-xl">
        <div>
          <p className="text-3xl">{time.days}</p>
          <p>Days</p>
        </div>

        <div>
          <p className="text-3xl">{time.hours}</p>
          <p>Hours</p>
        </div>

        <div>
          <p className="text-3xl">{time.minutes}</p>
          <p>Minutes</p>
        </div>

        <div>
          <p className="text-3xl">{time.seconds}</p>
          <p>Seconds</p>
        </div>
      </div>
    </section>
  );
}
