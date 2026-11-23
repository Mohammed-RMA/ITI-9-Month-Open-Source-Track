const keyPressed = document.getElementById("key");

keyPressed.addEventListener("keydown", (event) => {
  alert("You pressed the key: " + event.key);
});
keyPressed.addEventListener("mousedown", (event) => {
  if (event.button === 0) {
    alert("Left");
  } else if (event.button === 1) {
    alert("Middle");
  } else if (event.button === 2) {
    alert("Right");
  }
});

// 2 ================================================================
const startBtn = document.getElementById("startClock");
const clockDiv = document.getElementById("clock");
let clockInterval;
startBtn.addEventListener("click", (event) => {
  alert("Clock Started");
  if (clockInterval) {
    clearInterval(clockInterval);
  }
  clockInterval = setInterval(() => {
    let currentTime = new Date();
    clockDiv.textContent = currentTime.toLocaleTimeString();
  }, 1000);
});

document.addEventListener("keydown", (event) => {
  if (event.altKey && event.key.toLocaleLowerCase() === "w") {
    alert("Clock stopped");
    clearInterval(clockInterval);
    clockDiv.textContent = "";
  }
});
// 3 ================================================================
const checkAlpha = document.getElementById("checkAlpha");
checkAlpha.addEventListener("keydown", (event) => {
  event.preventDefault();
  const key = event.keyCode;
  if (key >= 65 && key <= 90) {
    checkAlpha.value += event.key;
  }
});
// 4 ================================================================
const images = ["./images/1.jpg", "./images/3.jpg", "./images/4.jpg"];
const gallery = document.querySelector(".gallery img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
let currentIndex = 0;
prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  gallery.src = images[currentIndex];
});
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex > images.length - 1) {
    currentIndex = 0;
  }
  gallery.src = images[currentIndex];
});
// 5 ================================================================
const imageGallery = document.querySelectorAll(".second-gallery img");
imageGallery.forEach((img) => {
  img.addEventListener("mouseenter", function () {
    img.classList.remove("high-opacity");
    img.classList.add("low-opacity");
  });

  img.addEventListener("mouseleave", function () {
    img.classList.remove("low-opacity");
    img.classList.add("high-opacity");
  });
});

// 1 ================================================================
const secondStartBtn = document.getElementById("startClock2");
const secondClockDiv = document.getElementById("clock2");
let secondClockInterval;
secondStartBtn.addEventListener("click", (event) => {
  alert("Clock Started");
  if (secondClockInterval) {
    clearInterval(secondClockInterval);
  }
  secondClockInterval = setInterval(() => {
    let currentTime = new Date();
    secondClockDiv.textContent = currentTime.toLocaleTimeString();
  }, 1000);
});

document.addEventListener("keydown", (event) => {
  if (
    secondClockInterval &&
    document.activeElement != keyPressed &&
    event.key.toLocaleLowerCase() === "w"
  ) {
    alert("Clock stopped");
    clearInterval(secondClockInterval);
    secondClockDiv.textContent = "";
  }
});

// 2 ================================================================
document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});
// 3 ================================================================
const maskedInput = document.getElementById("masked");
maskedInput.addEventListener("keydown", (event) => {
  event.preventDefault();
  let regex = /^[a-zA-Z]+$/;
  if (regex.test(event.key)) {
    maskedInput.value += event.key;
  }
});
