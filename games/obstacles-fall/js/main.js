const items=["red","blue","green","orange","logo"]
let currentItem
let lastItem=null
let hearts=3
let time=100
let timer

const display=document.getElementById("display")
const logoDisplay=document.getElementById("logoDisplay")
const heartsText=document.getElementById("hearts")
const timerBar=document.getElementById("timerBar")

function updateHearts(){
  heartsText.innerText="❤️".repeat(hearts)
}

function randomItem(){
  let newItem
  do{
    newItem=items[Math.floor(Math.random()*items.length)]
  }while(newItem===lastItem)
  lastItem=newItem
  currentItem=newItem

  if(newItem==="logo"){
    logoDisplay.style.display="block"
    display.style.background="#222"
  }else{
    logoDisplay.style.display="none"
    display.style.background=newItem
  }

  time=100
  updateTimerBar()
}

function startGame(){
  hearts=3
  updateHearts()
  randomItem()
  clearInterval(timer)
  timer=setInterval(()=>{
    time--
    updateTimerBar()
    if(time<=0){
      loseHeart()
    }
  },20)
}

function updateTimerBar(){
  timerBar.style.width=time+"%"
  if(time<30){
    timerBar.style.background="linear-gradient(90deg,#e74c3c,#ff0000)"
  } else if(time<60){
    timerBar.style.background="linear-gradient(90deg,#f1c40f,#f39c12)"
  } else{
    timerBar.style.background="linear-gradient(90deg,#00f260,#0575e6)"
  }
}

function check(color){
  if(!currentItem) return;
  flashEffect(color===currentItem)
  if(color===currentItem){
    randomItem()
  }else{
    loseHeart()
  }
}

function flashEffect(correct){
  const div=document.createElement("div")
  div.classList.add("flash")
  if(correct) div.classList.add("correctFlash")
  else div.classList.add("wrongFlash")
  display.appendChild(div)
  setTimeout(()=>div.remove(),300)
}

function loseHeart(){
  hearts--
  updateHearts()
  if(hearts<=0){
    clearInterval(timer)
    alert("💀 انتهت اللعبة")
  }else{
    randomItem()
  }
}