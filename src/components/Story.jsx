import Reveal from "./Reveal"

export default function Story(){

return(

<section id="story" className="py-24 text-center">

<Reveal>

<h2 className="text-5xl font-[Great_Vibes] text-[#C97B84] mb-12">
Our Story
</h2>

<div className="max-w-md mx-auto space-y-16">

<div>

<img
src="/images/image.jpeg"
className="rounded-2xl shadow-xl w-full"
/>

<p className="mt-6 text-lg leading-relaxed">

A simple walk together,  
a quiet promise in every step.  

Two hearts discovering  
that the journey feels right  
when walked hand in hand.

</p>

</div>

<div>

<img
src="/images/image2.png"
className="rounded-2xl shadow-xl w-full"
/>

<p className="mt-6 text-lg leading-relaxed">

Some moments don't need words —  
just a gentle hold  
and the warmth of knowing  

this is where forever begins.

</p>

</div>

</div>

</Reveal>

</section>

)

}