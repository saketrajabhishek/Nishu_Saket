import Reveal from "./Reveal"

export default function Hero(){

return(

<section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 bg-[#FFF8F3]">

<Reveal>

{/* Ganesh Image */}



<div className="relative flex justify-center mb-6">

{/* Golden Aura */}

<div className="absolute w-32 h-32 bg-[#FFD27A] rounded-full blur-2xl opacity-40 animate-pulse"></div>

{/* Ganesh Image */}

<img
src="/images/Ganesh.png"
alt="Lord Ganesh"
className="w-24 mb-6 relative z-10"
/>

</div>



{/* Sanskrit Shloka */}

<p className="text-lg leading-8 text-[#8C3A3A] font-serif mb-8">

वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
<br/>
निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
</p>


{/* Invitation Intro */}

<p className="text-sm tracking-widest text-[#8C3A3A] mb-4">

TOGETHER WITH THEIR FAMILIES

</p>

<p className="text-sm text-[#5C3A3A] mb-8">

request the honour of your presence  
<br/>
to bless the sacred union of

</p>


{/* Groom */}

<h1 className="text-4xl font-[Great_Vibes] text-[#C97B84]">

Saket Abhishek

</h1>

<p className="text-sm mt-2 mb-2">

SON OF

</p>

<p className="text-lg leading-relaxed text-[#5C3A3A]">

Sri. Madhu Kailash Jaiswal  
<br/>
&  
<br/>
Smt. Bobby Jaiswal

</p>


{/* Divider */}

<div className="my-6 text-[#f80000] text-2xl">
♥
</div>


{/* Bride */}

<h1 className="text-4xl font-[Great_Vibes] text-[#C97B84]">

Nishu Rani

</h1>

<p className="text-sm mt-2 mb-2">

DAUGHTER OF

</p>

<p className="text-lg leading-relaxed text-[#5C3A3A]">

Sri. Nilesh Jaiswal  
<br/>
&  
<br/>
Smt. Nitu Jaiswal

</p>


{/* Invitation Closing */}

<p className="mt-8 text-[#8C3A3A] text-sm leading-relaxed">

Your presence will make this celebration  
even more joyful and memorable.

</p>

<p className="mt-2 text-[#8C3A3A] text-sm">

Kindly grace the occasion with your blessings.

</p>


{/* Wedding Date */}

<p className="mt-6 text-xl text-[#C97B84] font-semibold">

27 April 2026

</p>

</Reveal>

</section>

)

}