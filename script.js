// ==== Select Elements ====
const body = document.body;
const hourHand = document.querySelector(".hour");
const minuteHand = document.querySelector(".minute");
const secondHand = document.querySelector(".second");
const digitalTime = document.querySelector("#digital-time");
const digitalDate = document.querySelector("#digital-date");
const themeButtons = document.querySelectorAll(".theme-btn");
const modeSwitch = document.querySelector(".mode-switch");

// Function to set theme
function setTheme(theme) {
    body.dataset.theme = theme;

    // Highlight active button
    themeButtons.forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.theme === theme);
    });

    // Save theme
    localStorage.setItem("theme", theme);
}

// Apply saved theme or default
setTheme(localStorage.getItem("theme") || "ocean");


// Add click events to all theme buttons
themeButtons.forEach(btn => {
    btn.addEventListener("click", () => setTheme(btn.dataset.theme));
});

// ==== Dark / Light Mode Toggle ====
function toggleDarkMode() {
    const isDark = body.classList.toggle("dark");
    modeSwitch.textContent = isDark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("mode", isDark ? "Dark Mode" : "Light Mode");
}

// Apply saved dark mode if present
if (localStorage.getItem("mode") === "Dark Mode") {
    body.classList.add("dark");
    modeSwitch.textContent = "Light Mode";
}

// Add click + keyboard support for dark mode toggle
modeSwitch.addEventListener("click", toggleDarkMode);
modeSwitch.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleDarkMode();
    }
});

// ==== Update Analog + Digital Clock ====
function updateTime() {
    const now = new Date();

    // --- Analog Hands ---
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours() % 12;

    const secDeg = (seconds / 60) * 360;
    const minDeg = ((minutes + seconds / 60) / 60) * 360;
    const hrDeg = ((hours + minutes / 60) / 12) * 360;

    secondHand.style.transform = `rotate(${secDeg}deg)`;
    minuteHand.style.transform = `rotate(${minDeg}deg)`;
    hourHand.style.transform = `rotate(${hrDeg}deg)`;

    // --- Digital Time ---
    if (digitalTime) {
        digitalTime.textContent = now.toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });
    }

    // --- Digital Date ---
    if (digitalDate) {
        digitalDate.textContent = now.toLocaleDateString(undefined, {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "2-digit",
        });
    }
}

// Start clock
updateTime();
setInterval(updateTime, 1000);