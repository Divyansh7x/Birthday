
// CREATE DECEMBER 2026 CALENDAR

const calendar = document.getElementById("calendarGrid");

const firstDay = new Date(2026, 11, 1).getDay();
const totalDays = 31;

for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("span");
    empty.classList.add("empty-day");
    calendar.appendChild(empty);
}

for (let day = 1; day <= totalDays; day++) {

    const date = document.createElement("span");
    date.textContent = day;

    if (day === 30) {
        date.classList.add("special-day");
    }

    calendar.appendChild(date);
}


// LIVE COUNTDOWN

const birthday = new Date(2026, 11, 30, 0, 0, 0).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = birthday - now;

    if (difference <= 0) {
        document.querySelector(".countdown-subtitle").textContent =
            "Today is the special day! Happy Birthday! 🎂";

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// OPEN EXISTING WELCOME PAGE

document.getElementById("beginSurprise").addEventListener("click", function () {
    window.location.href = "welcome.html";
});
