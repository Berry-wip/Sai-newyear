
let paginaActual = 0;

const totalPaginas = 4;

// NAVEGACIÓN

function mostrarPagina(numero) {

  document.querySelectorAll('.pagina').forEach(p => {
    p.classList.remove('activa');
  });

  document.getElementById('pagina' + numero).classList.add('activa');

  paginaActual = numero;

  const porcentaje = Math.round(
    ((numero + 1) / totalPaginas) * 100
  );

  document.getElementById('barra-actual').style.width =
    porcentaje + '%';

  document.getElementById('porcentaje').textContent =
    porcentaje + '%';

  window.scrollTo(0, 0);
}

function siguiente() {
  if (paginaActual < totalPaginas - 1) {
    mostrarPagina(paginaActual + 1);
  }
}

function anterior() {
  if (paginaActual > 0) {
    mostrarPagina(paginaActual - 1);
  }
}

// SOBRE

function abrirSobre() {

  const sobre = document.getElementById('sobre');

  if (sobre.classList.contains('abierto')) return;

  sobre.classList.add('abierto');
  sobre.classList.add('bloqueado');

  document.getElementById('indicacion').textContent =
    'Una carta especial te espera...';

  setTimeout(() => {
    mostrarPagina(1);
  }, 1600);
}

// REINICIAR CARTA

function reiniciar() {

  document.querySelectorAll('.mensaje').forEach(m => {
    m.classList.remove('visible');
  });

  const sobre = document.getElementById('sobre');

  sobre.classList.remove('abierto');
  sobre.classList.remove('bloqueado');

  document.getElementById('indicacion').textContent =
    'Una carta espera por ti. Toca el sello para abrirla.';

  mostrarPagina(0);
}

// MENSAJES SECRETOS

function revelar(numero) {

  document.getElementById('mensaje' + numero)
    .classList.toggle('visible');

}

// REPRODUCTOR DE MÚSICA

const audio = document.getElementById('audio');

function reproducirPausar() {

  if (audio.paused) {

    audio.play()
      .then(() => {
        actualizarMusica();
      })
      .catch(() => {

        document.getElementById('estado-musica').textContent =
          'No se pudo reproducir. Comprueba el archivo de audio.';

      });

  } else {

    audio.pause();
    actualizarMusica();

  }
}

// ACTUALIZAR CONTROLES Y VINILOS

function actualizarMusica() {

  const reproduciendo = !audio.paused;

  document.getElementById('boton-play').textContent =
    reproduciendo ? 'Ⅱ' : '▶';

  document.getElementById('boton-play-portada').textContent =
    reproduciendo ? 'Ⅱ' : '▶';

  document.getElementById('vinilo').classList.toggle(
    'girando',
    reproduciendo
  );

  document.getElementById('mini-vinilo').classList.toggle(
    'girando',
    reproduciendo
  );

  document.getElementById('estado-musica').textContent =
    reproduciendo ? 'Reproduciendo ♫' : 'En pausa';

}

// SINCRONIZAR ESTADO DEL AUDIO

audio.addEventListener('play', actualizarMusica);
audio.addEventListener('pause', actualizarMusica);
audio.addEventListener('ended', actualizarMusica);

// ESTRELLAS

function crearEstrella() {

  const contenedor = document.getElementById('estrellas');

  const estrella = document.createElement('span');

  estrella.className = 'estrella';
  estrella.textContent = '✧';

  estrella.style.left = Math.random() * 100 + 'vw';

  estrella.style.fontSize =
    (8 + Math.random() * 12) + 'px';

  estrella.style.animationDuration =
    (5 + Math.random() * 7) + 's';

  contenedor.appendChild(estrella);

  setTimeout(() => {
    estrella.remove();
  }, 12000);

}

// INICIAR PÁGINA

setInterval(crearEstrella, 600);

mostrarPagina(0);
