import { useEffect, useState } from "react"

export default function FloatingHearts(){

const [hearts,setHearts] = useState([])

useEffect(()=>{

const interval = setInterval(()=>{

const id = Date.now()

setHearts(h => [
...h,
{
id,
left: Math.random()*100,
size: 20 + Math.random()*20
}
])

setTimeout(()=>{
setHearts(h => h.filter(heart => heart.id !== id))
},6000)

},900)

return ()=>clearInterval(interval)

},[])

return(

<div className="pointer-events-none fixed inset-0 overflow-hidden z-0">

{hearts.map(heart=>(
<span
key={heart.id}
className="floating-heart"
style={{
left:`${heart.left}%`,
fontSize:`${heart.size}px`
}}
>
❤️
</span>
))}

</div>

)

}