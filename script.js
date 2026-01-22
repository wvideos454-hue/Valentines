let count = 5;
let finished = false;

const countdownEl = document.getElementById("countdown");
const button = document.getElementById("mainBtn");
const warning = document.getElementById("warning");

const screens = [
  "screen1",
  "screen2",
  "screen3",
  "screen4",
  "screen5",
  "final"
];

function showScreen(id) {
  screens.forEach(screen =>
    document.getElementById(screen).classList.add("hidden")
  );
  document.getElementById(id).classList.remove("hidden");
}

// Countdown
const timer = setInterval(() => {
  count--;
  countdownEl.textContent = count;

  if (count === 0) {
    clearInterval(timer);
    finished = true;
    showScreen("screen2");
  }
}, 1000);

// Early click
button.onclick = () => {
  if (!finished) {
    warning.classList.remove("hidden");
  }
};

function nextScreen() {
  showScreen("screen3");
}

function choice() {
  showScreen("screen4");
}

function nextValentine() {
  showScreen("screen5");
}

function finalReveal() {
  showScreen("final");
}