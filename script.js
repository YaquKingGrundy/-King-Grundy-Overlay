const countdown =
document.getElementById("countdown");
let timeLeft = 300;

let timer = setInterval(() => {
  if (timeLeft === 0) {
    clearInterval(timer);
    title.textContent = "TRANSMISSION LIVE";
    status.textContent = "TRANSMISSION // LIVE";
    signal.textContent = "● THE CHURCH IS LIVE";

    broadcast.classList.add("live-mode");
    
setTimeout(() => {
  broadcast.classList.remove("crimson-surge");
}, 3000);

    return;
  }
    timeLeft = timeLeft - 1;
  
if (timeLeft <= 5 && timeLeft > 0) {
  broadcast.classList.add("crimson-surge");
}


    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
  
    countdown.textContent = minutes + ":" + seconds;
}, 1000);
const title = document.getElementById("title");
const status = document.getElementById("status");
const broadcast = document.querySelector(".broadcast");
const signal = document.querySelector(".signal");
