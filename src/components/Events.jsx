import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function Events() {
  const events = [
    {
      title: "Haldi & Matkor 🌼",
      date: "26 April",
      time: "12:00 PM",
      bg: "bg-yellow-50",
      accent: "text-yellow-700",
      badge: "bg-yellow-500",
    },

    {
      title: "Mehndi Ceremony 🌿",
      date: "26 April",
      time: "4:00 PM",
      bg: "bg-green-50",
      accent: "text-green-700",
      badge: "bg-green-600",
    },

    {
      title: "Sangeet Night 🎶",
      date: "26 April",
      time: "7:00 PM",
      bg: "bg-purple-50",
      accent: "text-purple-700",
      badge: "bg-purple-600",
    },

    {
      title: "Barat & Wedding 💍",
      date: "27 April",
      time: "1:00 PM",
      bg: "bg-rose-50",
      accent: "text-rose-700",
      badge: "bg-rose-600",
    },
  ];

  return (
    <section id="events" className="py-24 px-6 text-center bg-[#FFF8F3]">
      <Reveal>
        <h2 className="text-5xl font-[Great_Vibes] text-[#C26A72] mb-16">
          Wedding Celebrations
        </h2>

        <div className="space-y-12 max-w-md mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`relative ${event.bg} rounded-3xl shadow-lg p-10 hover:shadow-xl transition duration-300`}
            >
              {/* Decorative Line */}

              <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto mb-8"></div>

              {/* Title */}

              <h3 className={`text-3xl font-semibold ${event.accent} mb-3`}>
                {event.title}
              </h3>

              {/* Date */}

              <p className={`text-lg ${event.accent} mb-6 tracking-wide`}>
                {event.date}
              </p>

              {/* Time */}

              <div
                className={`inline-block px-6 py-3 ${event.badge} text-white rounded-full text-lg shadow-md`}
              >
                Time: {event.time}
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
