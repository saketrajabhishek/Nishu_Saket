import { Howl } from "howler"

let backgroundSound
let introSound

export function playIntroMusic(onEnd){

  introSound = new Howl({
    src:["/music/IntroSong.mp3"],
    volume:0.6,
    onend: () => {
      if(onEnd) onEnd()
    }
  })

  introSound.play()
}

export function stopIntroMusic(){
  if(introSound){
    introSound.stop()
  }
}

export function startMusic(){

  backgroundSound = new Howl({
    src:["/music/Final.mp3"],
    loop:true,
    volume:0.5
  })

  backgroundSound.play()
}