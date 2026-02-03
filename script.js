const slides = document.querySelectorAll('.slide');
const boton = document.getElementById('btn');

let actual = 0;

// LOGICA NORMAL DE SLIDES
boton.addEventListener('click', () => {
  slides[actual].classList.remove('activo');
  actual++;

  if (actual >= slides.length) {
    actual = slides.length - 1;
    boton.style.display = 'none';
    return;
  }

  slides[actual].classList.add('activo');

  // ocultar boton siguiente en la slide DMC
  if (slides[actual].id === 'dmc-slide') {
    boton.style.display = 'none';
  }
});

// --- LOGICA DMC ---
let intentosNo = 0;

const textosNo = [
  " DMC ?",
  "Yo sé que quiere",
  "No te hagas la dificil 👀",
  "deci que si, fo"
];

const btnSi = document.getElementById('btn-si');
const btnNo = document.getElementById('btn-no');
const texto = document.getElementById('dmc-texto');

btnNo.addEventListener('click', () => {
  intentosNo++;

  if (intentosNo < textosNo.length) {
    texto.textContent = textosNo[intentosNo];
    btnSi.textContent = "Yo sé que quieres 😌";
  } else {
    // FINAL TRISTE
    slides[actual].classList.remove('activo');
    actual++;
    slides[actual].classList.add('activo');
  }
});

btnSi.addEventListener('click', () => {
  // CELEBRACION
  slides[actual].classList.remove('activo');
  actual++;
  slides[actual].classList.add('activo');
});
