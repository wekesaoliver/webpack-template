export function initCorousel(rootSelector = ".corousel", intervalMs = 5000) {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const track = root.querySelector(".corousel_track");
    const slides = Array.from(root.querySelectorAll(".corousel_slide"));

    const prevBtn = root.querySelector(".corousel_button_previous");
    const nextBtn = root.querySelector(".corousel_button_next");
    const dotsContainer = root.querySelector(".corousel_dots");

    // make dots based on how many slides

    const dots = slides.map((_, i) => {
        const dot = document.createElement("button");
        dot.className =
            "corousel_dot" + (i === 0 ? " corousel_dot--active" : "");
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => gotToSlide(i));
        dotsContainer.appendChild(dot);
        return dot;
    });

    let currentIndex = 0;
    let timerId = null;

    function updateUI() {
        // Move the strip: slide 0 => 0%, slide 1 => -100%, slide 2 => -200%, etc.
        const offsetPercent = -100 * currentIndex;
        track.style.transform = `translateX(${offsetPercent}%)`;

        // Update which dot is filled
        dots.forEach((d, i) => {
            d.classList.toggle("corousel_dots--active", i === currentIndex);
        });
    }

    function gotToSlide(index) {
        currentIndex = (index + slides.length) % slides.length; // wrap around
        updateUI();
        restartTimer();
    }

    function next() {
        gotToSlide(currentIndex + 1);
    }

    function prev() {
        gotToSlide(currentIndex - 1);
    }

    function startTimer() {
        stopTimer();
        timerId = setInterval(next, intervalMs); // auto-advance
    }

    function stopTimer() {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function restartTimer() {
        // keep autoplay feeling "fresh" when the user clicks
        startTimer();
    }

    nextBtn.addEventListener("click", next);
    prevBtn.addEventListener("click", prev);

    // pause on hover

    root.addEventListener("mouseenter", stopTimer);
    root.addEventListener("mouseleave", startTimer);

    updateUI();
    startTimer();
}

/*
We find the frame, the long strip, the slides, the buttons, and the dots area.
We create one dot for each slide and remember them in an array.
currentIndex is which picture we’re on (0, 1, 2…).
updateUI() moves the strip left so the right picture sits in the frame and fills the right dot.
goToSlide(i) changes currentIndex and refreshes the screen.
next() and prev() use goToSlide to move forward/back (and wrap around).
A timer calls next() every 5 seconds to auto-play.
When you click or hover, we restart or pause the timer so it feels nice.
*/
