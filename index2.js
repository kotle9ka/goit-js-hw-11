const timerEl = document.getElementById("timer2");
const startBtn = document.getElementById("startBtn");

let timerInterval;

function startTimer() {
    let time = 15000;

    startBtn.disabled = true;
    timerEl.classList.remove("animate");

    timerInterval = setInterval(() => {
        time -= 10;
        timerEl.textContent = (time / 1000).toFixed(3);

        if (time <= 7500 && !timerEl.classList.contains("animate")) {
            timerEl.classList.add("animate");
        }

        if (time <= 0) {
            clearInterval(timerInterval);
            timerEl.textContent = "0.000";
            startBtn.disabled = false;
            timerEl.classList.remove("animate");
        }
    }, 10);
}

startBtn.addEventListener("click", startTimer);
