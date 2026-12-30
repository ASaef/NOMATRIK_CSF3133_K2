// Automatic slideshow state and runner
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  if (slides.length === 0) {
    return;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer progress bar controls
let progress = 0;
const bar = document.getElementById("bar");
const progressText = document.getElementById("progressText");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("resetProgress");

function updateProgressUI() {
  bar.style.width = progress + "%";
  bar.textContent = progress + "%";

  if (progress >= 100) {
    progressText.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    progressText.textContent = progress + "% registered";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    if (progress > 100) {
      progress = 100;
    }
    updateProgressUI();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressUI();
});

// Independent collapsible FAQ toggles
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;
    const isOpen = panel.style.display === "block";
    panel.style.display = isOpen ? "none" : "block";
  });
});