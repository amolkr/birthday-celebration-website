window.onload = () => {
  document.body.classList.add("loaded");
  startTyping();
};

/* ===== TYPEWRITER ===== */
const lines = [
  " ",
  "Hi baby 💗 Lorem, ipsum dolor sit amet consectetur adipisicing elit. Optio, incidunt.",
  "My life was so dark, but you made it so beautiful like this...✨"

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
        setTimeout(type, 60); //90
      } else {
        textElement.innerHTML += "<br><br>";
        lineIndex++;
        charIndex = 0;
        setTimeout(type, 500); //700
      }
    } else {
      // show button after typing finishes
      document.body.classList.add("gradient"); // trigger gradient
      document.getElementById("nextBtn").classList.add("show");
      createHearts();
      createGlitters();
      createGlitters2();
      createGlitters3();
      createGlitters4();
      createGlitters5();
      startFireworks();
      const music = document.getElementById("bgMusic");
      music.loop = true;
      music.volume = 0.6; // keep it controlled
      music.play().catch(() => {});
    }
  }

  textElement.innerHTML = "";
  type();
}

/* Navigation */
function goNext() {
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "../vpage1/surprise.html";
  }, 800);
}

/* Hearts */
function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (10 + Math.random() * 20) + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }, 500);
}

function createGlitters() {
  setInterval(() => {
    const glitter = document.createElement("div");
    glitter.className = "glitter";
    glitter.innerText = "🌸";
    glitter.style.left = Math.random() * 100 + "vw";
    glitter.style.fontSize = (10 + Math.random() * 20) + "px";
    glitter.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(glitter);

    setTimeout(() => glitter.remove(), 5000);
  }, 500);
}

function createGlitters2() {
  setInterval(() => {
    const glitter2 = document.createElement("div");
    glitter2.className = "glitter2";
    glitter2.innerText = "🟠";
    glitter2.style.left = Math.random() * 100 + "vw";
    glitter2.style.fontSize = (10 + Math.random() * 20) + "px";
    glitter2.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(glitter2);

    setTimeout(() => glitter2.remove(), 5000);
  }, 500);
}

function createGlitters3() {
  setInterval(() => {
    const glitter3 = document.createElement("div");
    glitter3.className = "glitter3";
    glitter3.innerText = "❄️";
    glitter3.style.left = Math.random() * 100 + "vw";
    glitter3.style.fontSize = (10 + Math.random() * 20) + "px";
    glitter3.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(glitter3);

    setTimeout(() => glitter3.remove(), 5000);
  }, 500);
}

function createGlitters4() {
  setInterval(() => {
    const glitter4 = document.createElement("div");
    glitter4.className = "glitter4";
    glitter4.innerText = "🫧";
    glitter4.style.left = Math.random() * 100 + "vw";
    glitter4.style.fontSize = (10 + Math.random() * 20) + "px";
    glitter4.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(glitter4);

    setTimeout(() => glitter4.remove(), 5000);
  }, 500);
}

function createGlitters5() {
  setInterval(() => {
    const glitter5 = document.createElement("div");
    glitter5.className = "glitter5";
    glitter5.innerText = "✨";
    glitter5.style.left = Math.random() * 100 + "vw";
    glitter5.style.fontSize = (10 + Math.random() * 20) + "px";
    glitter5.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(glitter5);

    setTimeout(() => glitter5.remove(), 5000);
  }, 500);
}


function startFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];

  function createFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 30; i++) {
      particles.push({
        x: x,
        y: y,
        radius: 2,
        color: `hsl(${Math.random() * 360}, 100%, 60%)`,
        speedX: (Math.random() - 0.5) * 6,
        speedY: (Math.random() - 0.5) * 6,
        life: 60
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.life--;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      if (p.life <= 0) {
        particles.splice(index, 1);
      }
    });

    requestAnimationFrame(animate);
  }

  setInterval(createFirework, 800);
  animate();
}