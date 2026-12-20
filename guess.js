let input = document.querySelector("#rh")
let bus = document.querySelectorAll(".bu")
let num = Math.floor(Math.random() * 100) + 1
let count = 0

let check = () => {
  let guess = Number(input.value)

  if (!guess || guess < 1 || guess > 100) {
    alert("pls enter a number between 1-100")
    input.value = ""
    return
  }

  count++

  if (num > guess) {
    alert("pls enter higher number")
    input.value = ""
  }
  else if (num < guess) {
    alert("pls enter lower number")
    input.value = ""
  }
  else {
    alert(`got it in ${count} ${count === 1 ? "try" : "tries"} 🎉`)
    input.value = ""
  }
}

bus[0].addEventListener("click", check)

document.addEventListener("keydown", (ev) => {
  if (ev.key == 'Enter') {
    bus[0].click();
  }
})

bus[2].addEventListener("click", () => {
  location.reload()
})

bus[1].addEventListener("click", () => {
  alert(`the number was ${num}. better luck next time!`)
})
