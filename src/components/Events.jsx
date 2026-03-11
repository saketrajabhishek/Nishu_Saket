// import { motion } from "framer-motion"
// import Reveal from "./Reveal"

// export default function Events(){

// const events = [

// {
// title:"Haldi & Matkor 🌼",
// date:"26 April",
// time:"12:00 PM"
// },

// {
// title:"Mehndi Ceremony 🌿",
// date:"26 April",
// time:"4:00 PM"
// },

// {
// title:"Sangeet Night 🎶",
// date:"26 April",
// time:"7:00 PM"
// },

// {
// title:"Barat & Wedding 💍",
// date:"27 April",
// time:"1:00 PM"
// }

// ]

// return(

// <section id="events" className="py-24 px-6 text-center bg-[#FFF8F3]">

// <Reveal>

// <h2 className="text-5xl font-[Great_Vibes] text-[#C97B84] mb-16">
// Wedding Celebrations
// </h2>

// <div className="space-y-10 max-w-md mx-auto">

// {events.map((event,index)=>(

// <motion.div
// key={index}
// initial={{opacity:0, y:40}}
// whileInView={{opacity:1, y:0}}
// viewport={{once:true}}
// transition={{duration:0.6}}
// className="relative bg-white border border-[#F1E4D8] rounded-3xl shadow-lg p-8 hover:shadow-xl transition duration-300"
// >

// {/* Decorative Top Divider */}

// <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mb-6"></div>


// {/* Event Title */}

// <h3 className="text-2xl font-semibold text-[#8C3A3A] mb-2">

// {event.title}

// </h3>


// {/* Date */}

// <p className="text-sm text-[#8C3A3A] mb-4 tracking-wide">

// {event.date}

// </p>


// {/* Time Badge */}

// <div className="inline-block px-5 py-2 bg-[#C97B84] text-white rounded-full text-sm shadow-md">

// 🕰 {event.time}

// </div>

// </motion.div>

// ))}

// </div>

// </Reveal>

// </section>

// )

// }


import { motion } from "framer-motion"
import Reveal from "./Reveal"

export default function Events(){

const events = [

{
title:"Haldi & Matkor 🌼",
date:"26 April",
time:"12:00 PM",
bg:"bg-yellow-50",
accent:"text-yellow-700",
badge:"bg-yellow-500"
},

{
title:"Mehndi Ceremony 🌿",
date:"26 April",
time:"4:00 PM",
bg:"bg-green-50",
accent:"text-green-700",
badge:"bg-green-600"
},

{
title:"Sangeet Night 🎶",
date:"26 April",
time:"7:00 PM",
bg:"bg-purple-50",
accent:"text-purple-700",
badge:"bg-purple-600"
},

{
title:"Barat & Wedding 💍",
date:"27 April",
time:"1:00 PM",
bg:"bg-rose-50",
accent:"text-rose-700",
badge:"bg-rose-600"
}

]

return(

<section id="events" className="py-24 px-6 text-center bg-[#FFF8F3]">

<Reveal>

<h2 className="text-5xl font-[Great_Vibes] text-[#C97B84] mb-16">
Wedding Celebrations
</h2>

<div className="space-y-10 max-w-md mx-auto">

{events.map((event,index)=>(

<motion.div
key={index}
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
viewport={{once:true}}
transition={{duration:0.6}}
className={`relative ${event.bg} rounded-3xl shadow-lg p-8 hover:shadow-xl transition duration-300`}
>

{/* Decorative Line */}

<div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mb-6"></div>


{/* Title */}

<h3 className={`text-2xl font-semibold ${event.accent} mb-2`}>

{event.title}

</h3>


{/* Date */}

<p className={`text-sm ${event.accent} mb-4 tracking-wide`}>

{event.date}

</p>


{/* Time */}

<div className={`inline-block px-5 py-2 ${event.badge} text-white rounded-full text-sm shadow-md`}>

🕰 {event.time}

</div>

</motion.div>

))}

</div>

</Reveal>

</section>

)

}