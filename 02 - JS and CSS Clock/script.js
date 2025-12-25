const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".min-hand");
const secondHand = document.querySelector(".second-hand");

function displayHand(hourHandDeg, minuteHandDeg, secondHandDeg) {
    hourHand.style.transform = `rotate(${hourHandDeg}deg)`;
    minuteHand.style.transform = `rotate(${minuteHandDeg}deg)`;
    secondHand.style.transform = `rotate(${secondHandDeg}deg)`;
}

function startClock() {
    const s = setInterval(() => {
        // current time is accessed using Date object
        const date = new Date();

        // each clock hand is starting from 00:00:00 time, that's why 90deg is added (to offset the 90deg defined in CSS)
        let hourHandDeg = ((date.getHours() % 12) * 3600) / 120; // 1sec = 30/3600 deg
        let minuteHandDeg = date.getMinutes() * 60 * 0.1; // 1sec = 0.1deg
        let secondHandDeg =
            (date.getSeconds() === 0
                ? date.getSeconds() + 60
                : date.getSeconds()) * 6; // 1sec = 6deg

        // FIX SECOND HAND GLITCHING

        displayHand(hourHandDeg + 90, minuteHandDeg + 90, secondHandDeg + 90);
        // console.log(date.getSeconds());
    }, 1000);
    // clearInterval(s);
}

// function is called the HTML is fully parsed without waiting for external stylesheets and images - listened on document object using DOMContentLoaded event
// document.addEventListener("DOMContentLoaded", showClock);
document.addEventListener("DOMContentLoaded", startClock);
