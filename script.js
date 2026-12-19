
// =====================================
// PISCIOTTI STEREO 2.0
// FUNCIONES PRINCIPALES
// =====================================

// MENÚ PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", () => {

    const menuAbierto = navMenu.classList.toggle("active");

    menuToggle.textContent = menuAbierto ? "✕" : "☰";

    menuToggle.setAttribute(
      "aria-expanded",
      String(menuAbierto)
    );

  });

  // Cerrar menú al seleccionar una sección

  navMenu.querySelectorAll("a").forEach(enlace => {

    enlace.addEventListener("click", () => {

      navMenu.classList.remove("active");

      menuToggle.textContent = "☰";

      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}

// =====================================
// REPRODUCTOR DE RADIO
// =====================================

const playButton = document.getElementById("playButton");
const playerStatus = document.getElementById("playerStatus");

// Dirección de transmisión.
// Se agregará cuando el servidor de radio esté disponible.

const STREAM_URL = "";

let reproductor = null;
let reproduciendo = false;

if (playButton && playerStatus) {

  playButton.addEventListener("click", async () => {

    if (!STREAM_URL) {

      playerStatus.textContent =
        "Nuestra señal en vivo estará disponible próximamente.";

      playButton.textContent = "▶";

      return;

    }

    try {

      if (!reproductor) {

        reproductor = new Audio(STREAM_URL);

        reproductor.preload = "none";

      }

      if (!reproduciendo) {

        await reproductor.play();

        reproduciendo = true;

        playButton.textContent = "Ⅱ";

        playerStatus.textContent =
          "Estás escuchando Pisciotti Stereo 2.0.";

      } else {

        reproductor.pause();

        reproduciendo = false;

        playButton.textContent = "▶";

        playerStatus.textContent =
          "Transmisión pausada.";

      }

    } catch (error) {

      reproduciendo = false;

      playButton.textContent = "▶";

      playerStatus.textContent =
        "No fue posible conectar con la emisora. Intenta nuevamente.";

    }

  });

  // Detectar cuando la transmisión se interrumpe

  if (reproductor) {

    reproductor.addEventListener("error", () => {

      reproduciendo = false;

      playButton.textContent = "▶";

      playerStatus.textContent =
        "La señal de radio no está disponible.";

    });

  }

}

// =====================================
// AÑO AUTOMÁTICO DEL PIE DE PÁGINA
// =====================================

const footerCopyright = document.querySelector(".footer small");

if (footerCopyright) {

  footerCopyright.textContent =
    `© ${new Date().getFullYear()} Pisciotti Stereo 2.0. Proyecto educativo y comunitario.`;

}

// =====================================
// REPRODUCTOR DE PISCIOTTI STEREO 2.0
// =====================================
const radioAudio = document.getElementById("radioAudio");
const radioStatus = document.getElementById("radioStatus");
const radioSignalDot = document.getElementById("radioSignalDot");

if (radioAudio && radioStatus && radioSignalDot) {
  const setRadioStatus = (message, state = "") => {
    radioStatus.textContent = message;
    radioStatus.classList.remove("is-playing", "has-error");
    radioSignalDot.classList.remove("is-playing", "has-error");
    if (state) {
      radioStatus.classList.add(state);
      radioSignalDot.classList.add(state);
    }
  };

  radioAudio.volume = 1;
  radioAudio.addEventListener("playing", () => {
    setRadioStatus("Estás escuchando Pisciotti Stereo 2.0 en vivo.", "is-playing");
  });
  radioAudio.addEventListener("waiting", () => {
    setRadioStatus("Conectando con la señal… espera un momento.");
  });
  radioAudio.addEventListener("stalled", () => {
    setRadioStatus("La señal está tardando en llegar. Espera o vuelve a pulsar reproducir.");
  });
  radioAudio.addEventListener("pause", () => {
    if (!radioAudio.ended) setRadioStatus("Transmisión pausada. Pulsa ▶ para continuar.");
  });
  radioAudio.addEventListener("error", () => {
    setRadioStatus("No se pudo conectar. Comprueba tu internet e inténtalo de nuevo con el enlace directo.", "has-error");
  });
  radioAudio.addEventListener("ended", () => {
    setRadioStatus("La transmisión terminó. Vuelve a pulsar reproducir.");
  });
}
