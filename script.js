const envelopeContainer = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");
const letterWindow = document.querySelector(".letter-window");

const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");


const landingMusic = document.getElementById("bg-music-landing");
const finalMusic = document.getElementById("bg-music-final");

const noHoverSound = document.getElementById("hover-no-sound");
const yesClickSound = document.getElementById("yes-click-sound");


envelopeContainer.addEventListener("click", () => {
  yesClickSound.currentTime = 0;
  yesClickSound.play();

  setTimeout(() => {
    envelopeContainer.style.display = "none";
    letterContainer.style.display = "flex";

    landingMusic.volume = 0.5;
    landingMusic.play();

    setTimeout(() => {
      letterWindow.classList.add("open");
    }, 50);
  }, 120); 
});

noBtn.addEventListener("mouseenter", () => {
  noHoverSound.currentTime = 0;
  noHoverSound.play();

  const distance = 200;
  const angle = Math.random() * Math.PI * 2;

  const moveX = Math.cos(angle) * distance;
  const moveY = Math.sin(angle) * distance;

  noBtn.style.transition = "transform 0.3s ease";
  noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});


yesBtn.addEventListener("click", () => {
  yesClickSound.currentTime = 0;
  yesClickSound.play();

  const fadeOut = setInterval(() => {
    if (landingMusic.volume > 0.05) {
      landingMusic.volume -= 0.05;
    } else {
      landingMusic.pause();
      landingMusic.currentTime = 0;
      clearInterval(fadeOut);

      finalMusic.volume = 0.5;
      finalMusic.play();
    }
  }, 80);

  title.textContent = "Yippeeee!";
  catImg.src = "cat_dance.gif";
  letterWindow.classList.add("final");
  buttons.style.display = "none";
  finalText.style.display = "block";
});
