let time = 30;

let timer = setInterval(() => {
  time--;
  document.getElementById("timer").textContent = time;

  if (time === 15) {
    document.getElementById("warning").textContent = "Половина часу пройшла!";
  }

  if (time === 0) {
    clearInterval(timer);
    document.getElementById("warning").textContent = "Час все!";
  }
}, 1000);


const timerEl = document.getElementById("timer2");
const startBtn = document.getElementById("startBtn");
const animationEl = document.getElementById("animation");

let timerInterval;

function startTimer() {
    let time = 30000;
    startBtn.disabled = true;
    animationEl.classList.remove("animate");

    timerInterval = setInterval(() => {
        time -= 10;
        timerEl.textContent = (time / 1000).toFixed(3);

        if (time <= 10000 && !animationEl.classList.contains("animate")) {
            animationEl.classList.add("animate");
        }

        if (time <= 0) {
            clearInterval(timerInterval);
            timerEl.textContent = "0.000";
            startBtn.disabled = false;
            animationEl.classList.add("animate");
        }
    }, 10); 
}