window.onload = () => {
  document.body.classList.add("loaded");
  startTyping();
};

/* ===== TYPEWRITER ===== */
const lines = [
  " ",
  "Lorem ipsum dolor sit amet consectetur adipisicing m optio, vitae eveniet exercitationem nesciunt in quos eos non commodi quam"

];

let lineIndex = 0;
let charIndex = 0;

function startTyping() {
  const textElement = document.getElementById("text");

  function type() {
    if (lineIndex < lines.length) {
      if (charIndex < lines[lineIndex].length) {
        textElement.innerHTML += lines[lineIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 70); //90
      } else {
        textElement.innerHTML += "<br><br>";
        lineIndex++;
        charIndex = 0;
        setTimeout(type, 700); //700
      }
    } else {
      
    }
  }

  textElement.innerHTML = "";
  type();
}


/* ===== Confetti ===== */
for (let i = 0; i < 120; i++) {
  const c = document.createElement("div");
  c.className = "confetti";
  c.style.left = Math.random() * 100 + "vw";
  c.style.background = `hsl(${Math.random() * 360},100%,50%)`;
  c.style.animationDuration = 3 + Math.random() * 4 + "s";
  document.body.appendChild(c);
}

/* ===== Fireworks ===== */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

function explode(x, y) {
  for (let i = 0; i < 60; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      life: 100,
      color: `hsl(214, 100%, 50%)`
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life--;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 3, 3);
    if (p.life <= 0) particles.splice(i, 1);
  });
  requestAnimationFrame(animate);
}
setInterval(() => explode(Math.random() * canvas.width, Math.random() * canvas.height / 2), 1200);
animate();