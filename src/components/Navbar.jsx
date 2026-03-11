import { motion } from "framer-motion"

export default function Navbar(){

return(

<motion.nav
initial={{y:-80}}
animate={{y:0}}
transition={{duration:0.8}}
className="fixed top-0 w-full backdrop-blur bg-white/70 shadow z-50"
>

<div className="max-w-5xl mx-auto flex justify-between items-center p-4">

<div className="font-[Great_Vibes] text-2xl text-rose-500">
S ♥ N
</div>

<div className="space-x-4 text-sm">

<a href="#story">Story</a>
<a href="#events">Events</a>
<a href="#venue">Venue</a>

</div>

</div>

</motion.nav>

)

}