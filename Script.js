const player=document.getElementById("player")
let mario={
    x: 0,
    y: 550,
    w: 50,
    h: 50
}
let platform1={
    x: 700,
    y: 220,
    w: 200,
    h: 20

}
document.addEventListener("keydown", (e)=>{
    if(e.key=="d"){
        mario.x+=10
        player.style.left=mario.x+"px"   
    }
    if(e.key==" "){
        mario.y+=35
        console.log("Playe om: ", mario.y)
        player.style.bottom=mario.y+"px"   
    }
})
let gravity=10
setInterval(()=>{
    mario.y-=gravity
    if(mario.y<50){
        mario.y=50
    }
    player.style.bottom=mario.y+"px"
    if( isCrashing(mario, platform1)  ){
        gravity=0
    }else{gravity = 10}
},
100)

function isCrashing(a, b) {
  let c1 = a.x < b.x + b.w;
  let c2 = a.x + a.w > b.x;
  let c3 = a.y < b.y + b.h;
  let c4 = a.y + a.h > b.y;

  return c1 && c2 && c3 && c4;
}
