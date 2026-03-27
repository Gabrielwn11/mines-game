const grid = document.getElementById("grid")
const saldoEl = document.getElementById("saldo")
const multiEl = document.getElementById("multi")
const cashBtn = document.getElementById("cashBtn")

let bombs = []
let totalBombs = 3
let gameOver = false
let playing = false

let saldo = 1000
let bet = 100
let multi = 1.0
let revealed = 0

updateUI()

function startGame() {
  grid.innerHTML = ""
  bombs = []
  gameOver = false
  playing = true
  revealed = 0

  bet = parseInt(document.getElementById("bet").value) || 100
  totalBombs = parseInt(document.getElementById("bombs").value) || 3

  if (saldo < bet) {
    alert("Saldo insuficiente!")
    return
  }

  saldo -= bet
  multi = 1.0
  updateUI()

  cashBtn.disabled = false

  // gerar bombas
  while (bombs.length < totalBombs) {
    let n = Math.floor(Math.random() * 25)
    if (!bombs.includes(n)) bombs.push(n)
  }

  for (let i = 0; i < 25; i++) {
    const div = document.createElement("div")
    div.classList.add("cell")

    div.onclick = () => clickCell(div, i)

    grid.appendChild(div)
  }
}

function clickCell(div, i) {
  if (!playing || gameOver || div.classList.contains("revealed")) return

  div.style.pointerEvents = "none"

  // delay estilo cassino
  setTimeout(() => {

    if (bombs.includes(i)) {
      explodeEffect(div)
      gameOver = true
      playing = false
      revealAll()
      return
    }

    revealDiamond(div)

    revealed++

    let safe = 25 - totalBombs
    multi = 1 + (revealed / safe) * (totalBombs * 0.6)

    updateUI()

  }, 150)
}

function revealDiamond(div) {
  div.classList.add("revealed")
  div.innerHTML = "💎"

  // animação
  div.animate([
    { transform: "scale(0.6)", opacity: 0 },
    { transform: "scale(1.2)", opacity: 1 },
    { transform: "scale(1)" }
  ], {
    duration: 300,
    easing: "ease-out"
  })
}

function explodeEffect(div) {
  div.classList.add("bomb")
  div.innerHTML = "💣"

  div.animate([
    { transform: "scale(1)" },
    { transform: "scale(1.4)" },
    { transform: "scale(1)" }
  ], {
    duration: 300
  })

  screenShake()
}

function cashout() {
  if (!playing || gameOver) return

  let ganho = Math.floor(bet * multi)
  saldo += ganho

  playing = false
  gameOver = true
  cashBtn.disabled = true

  updateUI()
  winEffect()

  // MOSTRAR POPUP BONITO
  const popup = document.getElementById("popupWin")
  const valor = document.getElementById("popupValor")

  valor.innerText = "+$" + ganho

  popup.classList.add("show")

  // fechar sozinho
  setTimeout(() => {
    popup.classList.remove("show")
  }, 2000)
}

function revealAll() {
  const cells = document.querySelectorAll(".cell")

  cells.forEach((cell, i) => {
    if (bombs.includes(i)) {
      cell.innerHTML = "💣"
      cell.classList.add("bomb")
    }
  })
}

function updateUI() {
  saldoEl.innerText = saldo
  multiEl.innerText = multi.toFixed(2) + "x"
}

function screenShake() {
  document.body.animate([
    { transform: "translate(0)" },
    { transform: "translate(-10px, 5px)" },
    { transform: "translate(10px, -5px)" },
    { transform: "translate(0)" }
  ], {
    duration: 300
  })
}

function winEffect() {
  document.body.animate([
    { boxShadow: "0 0 0px #22c55e" },
    { boxShadow: "0 0 40px #22c55e" },
    { boxShadow: "0 0 0px #22c55e" }
  ], {
    duration: 500
  })
}
function animateValue(el, start, end, duration) {
  let startTime = null

  function update(currentTime) {
    if (!startTime) startTime = currentTime
    let progress = (currentTime - startTime) / duration

    let value = Math.floor(start + (end - start) * progress)
    el.innerText = "+$" + value

    if (progress < 1) {
      requestAnimationFrame(update)
    } else {
      el.innerText = "+$" + end
    }
  }

  requestAnimationFrame(update)
}
function confettiEffect() {
  for (let i = 0; i < 50; i++) {
    const conf = document.createElement("div")
    conf.classList.add("confetti")

    conf.style.left = Math.random() * 100 + "vw"
    conf.style.animationDuration = (Math.random() * 2 + 2) + "s"

    document.body.appendChild(conf)

    setTimeout(() => conf.remove(), 3000)
  }
}