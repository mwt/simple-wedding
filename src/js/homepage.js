//
// Scripts
//

window.addEventListener("DOMContentLoaded", (event) => {
  "use strict";

  /*=============================================================================
   Countdown Section
  =============================================================================*/

  const countdown = document.getElementById("countdown");

  const weddingDate = new Date(
    countdown.getAttribute("data-countdown-date")
  );

  // Define variables for each unit of time in miliseconds
  const DAYS = 1000 * 60 * 60 * 24;
  const HOURS = 1000 * 60 * 60;
  const MINUTES = 1000 * 60;
  const SECONDS = 1000;

  // Update the countdown every second
  const interval = setInterval(() => {
    const now = new Date();

    // Let anniversary date be the same day and month as the wedding date, but in the current year
    // If the anniversary date has already passed this year, let it be the same day and month as the wedding date, but in the next year
    const anniversaryDate = new Date(weddingDate);
    anniversaryDate.setFullYear(now.getFullYear());
    if (anniversaryDate < now) {
      anniversaryDate.setFullYear(now.getFullYear() + 1);
    }

    // Two timer distances, number of years since the wedding date (rounded up) and the number of milliseconds until the next anniversary date
    const anniversaryNumber = anniversaryDate.getFullYear() - weddingDate.getFullYear();
    const distance = anniversaryDate.getTime() - now.getTime();

    // Calculate the countdown values
    const countdownValues = {
      days: Math.floor(distance / DAYS),
      hours: Math.floor((distance % DAYS) / HOURS),
      minutes: Math.floor((distance % HOURS) / MINUTES),
      seconds: Math.floor((distance % MINUTES) / SECONDS),
    };

    // Update the countdown elements every second
    for (const [key, value] of Object.entries(countdownValues)) {
      const unitElement = countdown.querySelector(
        `[data-countdown-unit="${key}"]`
      );
      if (unitElement) {
        unitElement.innerHTML = String(value).padStart(2, "0");
      }
    }

    // Update the anniversary number
    const anniversaryNumberElement = document.getElementById("anniversary-number");
    if (anniversaryNumberElement) {
      anniversaryNumberElement.innerHTML = String(anniversaryNumber);
    }
  }, 1000);

  /*=============================================================================
   Mobile Navbar Section
  =============================================================================*/

  const mobileNavbar = document.getElementById("navbarToggle");

  mobileNavbar.addEventListener("click", (e) => {
    // Toggle the aria-expanded attribute
    e.currentTarget.setAttribute(
      "aria-expanded",
      e.currentTarget.getAttribute("aria-expanded") === "true"
        ? "false"
        : "true"
    );

    // Toggle the collapsed class (doesn't do anything, but bootstrap does it)
    e.currentTarget.classList.toggle("collapsed");

    // Toggle the show class
    const navbar = document.getElementById("navbarResponsive");
    navbar.classList.toggle("show");
  });
});
