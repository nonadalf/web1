const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
const start = document.getElementById("start");
const her = document.getElementById("her");
const min = document.getElementById("min");
const sec = document.getElementById("sec");
const codeColor = document.getElementById("codeColor");
const addbtn = document.getElementById("addbtn");
const minsbtn = document.getElementById("minsbtn");

// ... (your existing element selectors) ...

let timerInterval;
let seconds = 0, minutes = 0, hours = 0;

// Helper to update the UI
function updateDisplay() {
    sec.textContent = seconds.toString().padStart(2, '0');
    min.textContent = minutes.toString().padStart(2, '0');
    her.textContent = hours.toString().padStart(2, '0');
}

// Logic to handle time calculations
function addTime(amount) {
    minutes += amount;
    // Normalize time if minutes exceed 60 or go below 0
    if (minutes >= 60) {
        hours += Math.floor(minutes / 60);
        minutes %= 60;
    } else if (minutes < 0) {
        // Simple borrowing logic
        let needed = Math.ceil(Math.abs(minutes) / 60);
        if (hours >= needed) {
            hours -= needed;
            minutes = 60 + (minutes % 60);
        } else {
            hours = 0;
            minutes = 0;
        }
    }
    updateDisplay();
}

// Start Timer
start.onclick = function() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        seconds++;
        if (seconds === 60) { seconds = 0; minutes++; }
        if (minutes === 60) { minutes = 0; hours++; }

        updateDisplay();

        const r = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
        document.body.style.backgroundColor = "#" + r;
        codeColor.innerHTML = r;
    }, 1000);
};

// Define button actions once (outside the loop)
addbtn.onclick = () => addTime(60);
minsbtn.onclick = () => addTime(-60);

// Stop Timer
stop.onclick = () => clearInterval(timerInterval);

// Reset Timer
reset.onclick = function() {
    clearInterval(timerInterval);
    seconds = 0; minutes = 0; hours = 0;
    updateDisplay();
    codeColor.textContent = "xxxxxx";
    document.body.style.backgroundColor = "#fff";
};