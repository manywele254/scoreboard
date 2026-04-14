let pointsEarned = document.getElementById("points");
let plusOne = document.getElementById("plus-one");
let plusTwo = document.getElementById("plus-two");
let plusThree = document.getElementById("plus-three");
let pointsHome = document.getElementById("points-home");
let pointsGuest = document.getElementById("points-guest");

let points = 0;

function addOneGuets() {
  points += 1;
  pointsGuest.textContent = points;
}
function addOneHome() {
  points += 1;
  pointsHome.textContent = points;
}

function addTwoGuets() {
  points += 2;
  pointsGuest.textContent = points;
}
function addTwoHome() {
  points += 2;
  pointsHome.textContent = points;
}
