let homeCount = document.getElementById("home-count");
let guestCount = document.getElementById("guest-count");

let homeEl = 0;
let guestEl = 0;

function add1H() {
  homeEl += 1;
  homeCount.textContent = homeEl;
}

function add2H() {
  homeEl += 2;
  homeCount.textContent = homeEl;
}

function add3H() {
  homeEl += 3;
  homeCount.textContent = homeEl;
}

function add1G() {
  guestEl += 1;
  guestCount.textContent = guestEl;
}

function add2G() {
  guestEl += 2;
  guestCount.textContent = guestEl;
}

function add3G() {
  guestEl += 3;
  guestCount.textContent = guestEl;
}
