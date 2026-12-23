const player = document.getElementById("player");
const mission = document.getElementById("mission");
const exit = document.getElementById("exit");

let x = 50;
let y = 50;
let completed = false;

function move(direction) {
  if (completed) return;

  const speed = 5;

  if (direction === "left") x -= speed;
  if (direction === "right") x += speed;
  if (direction === "up") y -= speed;
  if (direction === "down") y += speed;

  x = Math.max(5, Math.min(95, x));
  y = Math.max(5, Math.min(95, y));

  player.style.left = x + "%";
  player.style.top = y + "%";

  if (y < 15 && x > 40 && x < 60) {
    completed = true;
    mission.textContent = "Миссия выполнена!";
    exit.textContent = "ПОБЕГ!";
    exit.style.background = "#278b45";
  }
}