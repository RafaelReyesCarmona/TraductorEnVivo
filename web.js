// Los momentos de cada vídeo.
document.querySelectorAll('[data-t]').forEach(button => button.addEventListener('click', () => {
  const demo = document.getElementById(button.dataset.video)
  document.querySelectorAll('video').forEach(video => video !== demo && video.pause())
  demo.currentTime = Number(button.dataset.t)
  demo.play().catch(() => {})
}))

// La pantalla de lectura se escribe como en la app: primero lo que se oye y, enseguida, la traducción.
const talk = [
  ['Good morning, thanks for coming. Shall we start with the budget?', 'Buenos días, gracias por venir. ¿Empezamos por el presupuesto?'],
  ['Le musée ferme à six heures, mais le jardin reste ouvert.', 'El museo cierra a las seis, pero el jardín sigue abierto.'],
  ['Entschuldigung, fährt dieser Zug nach Hamburg?', 'Disculpe, ¿este tren va a Hamburgo?'],
]
const from = document.getElementById('from'), to = document.getElementById('to')
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const wait = ms => new Promise(done => setTimeout(done, ms))
  const write = async (line, text, pace) => {
    const words = text.split(' ')
    for (let i = 1; i <= words.length; i++) {
      line.textContent = words.slice(0, i).join(' ')
      await wait(pace)
    }
  }
  const run = async () => {
    await wait(2500)
    for (let i = 1; ; i = (i + 1) % talk.length) {
      from.textContent = to.textContent = ''
      await Promise.all([write(from, talk[i][0], 260), wait(1200).then(() => write(to, talk[i][1], 250))])
      await wait(3200)
    }
  }
  run()
}
