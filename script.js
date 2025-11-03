const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clickSound = new Audio("click.mp3");
let currentInput = "";

// Fungsi utama
function handleInput(value) {
if (value === "C") {
    currentInput = "";
    display.value = "";
} else if (value === "⌫") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
} else if (value === "=") {
    try {
    currentInput = eval(currentInput).toString();
    display.value = currentInput;
    } catch {
    display.value = "Error";
    currentInput = "";
    }
} else {
    currentInput += value;
    display.value = currentInput;
}
}

// Efek suara klik
function playClick() {
clickSound.currentTime = 0;
clickSound.play().catch(() => {});
}

// Efek glow animasi
function triggerGlow(btn) {
btn.classList.add("glow");
setTimeout(() => btn.classList.remove("glow"), 150);
}

// Klik pakai mouse
buttons.forEach((btn) => {
btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    handleInput(value);
    triggerGlow(btn);
    playClick();
});
});

// Tekan keyboard
document.addEventListener("keydown", (e) => {
const key = e.key;
let value = null;

if ((key >= "0" && key <= "9") || "+-*/.".includes(key)) {
    value = key;
} else if (key === "Enter" || key === "=") {
    value = "=";
} else if (key === "Backspace") {
    value = "⌫";
} else if (key.toLowerCase() === "c" || key === "Escape") {
    value = "C";
}

if (value) {
    const btn = document.querySelector(`.btn[data-value="${value}"]`);
    handleInput(value);
    if (btn) triggerGlow(btn);
    playClick();
}
});
