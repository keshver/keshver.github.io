function toggleMode() {
  document.documentElement.classList.toggle("light")
}

// ===== camada 3: efeito de digitação =====
const typedEl = document.getElementById("typed")
const phrases = [
  "Estudante de Análise e Desenvolvimento de Sistemas",
  "Back-end e Banco de Dados",
  "Foco em Cibersegurança",
]

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches

let phraseIndex = 0
let charIndex = 0
let deleting = false

function type() {
  const current = phrases[phraseIndex]

  if (!deleting) {
    charIndex++
    typedEl.textContent = current.slice(0, charIndex)

    if (charIndex === current.length) {
      deleting = true
      setTimeout(type, 1800) // espera a frase completa aparecer
      return
    }
    setTimeout(type, 70)
  } else {
    charIndex--
    typedEl.textContent = current.slice(0, charIndex)

    if (charIndex === 0) {
      deleting = false
      phraseIndex = (phraseIndex + 1) % phrases.length
      setTimeout(type, 400)
      return
    }
    setTimeout(type, 35)
  }
}

// só anima se a pessoa não pediu menos movimento
if (typedEl && !reduceMotion) {
  type()
}
