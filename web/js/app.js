// UI wiring: panel toggles and keyboard shortcuts.
// Audio (metronome, tuner, onset detection) and score rendering are not built yet.

const layout = document.querySelector(".layout");
const library = document.getElementById("library");
const feedback = document.getElementById("feedback");
const toggleLibraryBtn = document.getElementById("toggle-library");
const toggleFeedbackBtn = document.getElementById("toggle-feedback");
const playBtn = document.getElementById("play");

function setPanelVisible(panel, button, layoutClass, visible) {
  panel.classList.toggle("collapsed", !visible);
  button.setAttribute("aria-expanded", String(visible));
  layout.classList.toggle(layoutClass, !visible);
}

function toggleLibrary() {
  const visible = library.classList.contains("collapsed");
  setPanelVisible(library, toggleLibraryBtn, "left-hidden", visible);
}

function toggleFeedback() {
  const visible = feedback.classList.contains("collapsed");
  setPanelVisible(feedback, toggleFeedbackBtn, "right-hidden", visible);
}

let playing = false;
function togglePlay() {
  // Placeholder: the metronome is added in the audio step.
  playing = !playing;
  playBtn.textContent = playing ? "Stop" : "Play";
}

toggleLibraryBtn.addEventListener("click", toggleLibrary);
toggleFeedbackBtn.addEventListener("click", toggleFeedback);
playBtn.addEventListener("click", togglePlay);

document.addEventListener("keydown", (event) => {
  // Don't hijack keys while the user is typing in a field.
  const tag = event.target.tagName;
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

  switch (event.key) {
    case " ":
      event.preventDefault();
      togglePlay();
      break;
    case "l":
    case "L":
      toggleLibrary();
      break;
    case "f":
    case "F":
      toggleFeedback();
      break;
    // Arrow keys move between measures once a score is loaded.
    case "ArrowLeft":
    case "ArrowRight":
      break;
  }
});
