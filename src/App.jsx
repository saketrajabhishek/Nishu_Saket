import { useState } from "react"

import WelcomeScreen from "./components/WelcomeScreen"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Story from "./components/Story"
import Events from "./components/Events"
import Countdown from "./components/Countdown"
import Venue from "./components/Venue"
import WarmRegards from "./components/WarmRegards"
import FloatingHearts from "./components/FloatingHearts"
import useSmoothScroll from "./useSmoothScroll"

function App(){

useSmoothScroll()

const [entered,setEntered] = useState(false)

if(!entered){

return <WelcomeScreen onEnter={()=>setEntered(true)}/>

}

return(

<div className="relative">
<FloatingHearts/>
<Navbar/>
<Hero/>
<Story/>
<Events/>
<Countdown/>
<Venue/>
<WarmRegards/>
</div>

)

}

export default App

