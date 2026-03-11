import { startMusic, playIntroMusic, stopIntroMusic } from "../MusicPlayer"
import { useEffect } from "react"

export default function WelcomeScreen({onEnter}){

const params = new URLSearchParams(window.location.search)
const guest = params.get("guest")

useEffect(()=>{

  playIntroMusic(()=>{
    stopIntroMusic()
    startMusic()
    onEnter()
  })

},[])

return(

<div className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-[#FFF8F3] to-[#FFEFE8]">

{/* Ganesh Glow */}

<div className="relative mb-6">

<div className="absolute inset-0 rounded-full blur-xl bg-[#FFD27A] opacity-40 animate-pulse"></div>

<img
src="/images/Ganesh.png"
className="w-36 relative z-10"
/>

</div>

<p className="text-[#C97B84] text-lg mb-2">
श्री गणेशाय नमः
</p>

<p className="text-lg leading-8 text-[#8C3A3A] font-serif mb-6">

वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।  
<br/>
निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥

</p>

<div className="relative mb-6">
<div className="text-3xl">🪔</div>
<div className="absolute left-1/2 -translate-x-1/2 top-0 w-6 h-6 bg-yellow-400 rounded-full blur-lg opacity-60 animate-pulse"></div>
</div>

<h2 className="text-xl text-[#5C3A3A]">

Welcome {guest ? guest : "Dear Guest"}

</h2>

<p className="mt-4 text-[#8C3A3A] italic">

Please listen to the blessing...

</p>
</div>

)
}