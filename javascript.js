const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const audio = document.getElementById("audio-capitulo");
const qtdCapitulo = 10;
const legendaCapitulo = document.getElementById("legenda-capitulo");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

let capituloAtual = 1;

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${min}:${sec}`;
}

window.addEventListener("DOMContentLoaded", () => {
  audio.src = "./audios/" + capituloAtual + ".mp3";
  audio.load();
});

audio.addEventListener("loadedmetadata", () => {
  progress.max = Math.floor(audio.duration);
  duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  progress.value = Math.floor(audio.currentTime);
  currentTime.textContent = formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {
  audio.currentTime = progress.value;
});
botaoPlayPause.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    botaoPlayPause.classList.add("tocando");
  } else {
    audio.pause();
    botaoPlayPause.classList.remove("tocando");
  }
});

botaoProximoCapitulo.addEventListener("click", () => {
  audio.pause();
  botaoPlayPause.classList.remove("tocando");
  if (capituloAtual < qtdCapitulo) {
    capituloAtual = capituloAtual + 1;
  } else {
    capituloAtual = 1;
  }
  audio.src = "./audios/" + capituloAtual + ".mp3";
  legendaCapitulo.innerText = `Capítulo ${capituloAtual}`;
});

botaoCapituloAnterior.addEventListener("click", () => {
  // pausarFaixa();
  audio.pause();
  botaoPlayPause.classList.remove("tocando");
  if (capituloAtual === 1) {
    capituloAtual = qtdCapitulo;
  } else {
    capituloAtual = capituloAtual - 1;
  }
  audio.src = "./audios/" + capituloAtual + ".mp3";
  legendaCapitulo.innerText = `Capítulo ${capituloAtual}`;
});
