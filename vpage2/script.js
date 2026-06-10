
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});

/* Reveal video */
function reveal() {
  const cover = document.getElementById("cover");
  const video = document.getElementById("video");
  const btn = document.getElementById("revealBtn");

  cover.classList.add("hide");
  btn.style.display = "none";

  setTimeout(() => {
    video.play();
  }, 400);
}

/* After video ends */
const video = document.getElementById("video");

video.onended = () => {
  document.getElementById("finalMsg").classList.add("show");
  document.getElementById("nextBtn").style.display = "inline-block";
};

/* Next page */
function goNext() {
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "../page4card/container.html";
  }, 600);
}
