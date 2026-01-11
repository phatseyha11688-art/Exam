const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

// Ensure the button is ready to move by setting initial styles
noBtn.style.position = "fixed";

yesBtn.addEventListener("click", () => {
  question.innerHTML = "I knew you would say yes!";
  gif.src = "https://media.tenor.com/OtR5vp1C3QcAAAAe/fb-f-band-i-gdown.png";
});

function moveButton() {
  // Get button dimensions
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  // Calculate safe boundaries (Top: 0, Left: 0, Right: Window Width, Bottom: Window Height)
  const maxX = window.innerWidth - btnWidth;
  const maxY = window.innerHeight - btnHeight;

  // Generate random positions within those specific boundaries
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  // Apply the new coordinates
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
}

// Event Listeners
noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveButton();
});
