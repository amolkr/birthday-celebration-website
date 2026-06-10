window.onload = () => {
  document.body.classList.add("loaded");
};

function goNext() {
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "/page2mssg/message.html";
  }, 800);
}
