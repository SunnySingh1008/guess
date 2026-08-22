
let parent=document.querySelector(".parent")
let container=document.querySelector(".container")
let input=document.querySelector("#rh")
let bus=document.querySelectorAll(".bu")
let num= Math.round(Math.random()*100)
console.log(num)
let count=0
let check=()=>{
 
do{
  let guess=Number(input.value)
  if(num>guess){
    alert("pls enter higher number")
    input.value=""
  }
  else if(num<guess){
 alert("pls enter lower number")
  input.value=""
  }
  else{
     alert(`got it in ${count} triel`)
      input.value=""
  }
count++
}while(num!=guess)
}

  bus[0].addEventListener("click",check)

  document.addEventListener("keydown",(ev)=>{
    if(ev.key=='Enter'){
      bus[0].click();
    }
  })
  bus[2].addEventListener("click",()=>{
    location.reload()
  })
  bus[1].addEventListener("click",()=>{
   alert("loossssserrr")
  })
