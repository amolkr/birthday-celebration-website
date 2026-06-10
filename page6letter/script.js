window.onload = () => {
  document.body.classList.add("loaded");
  startTyping();
};

/* ===== TYPEWRITER ===== */
const lines = [
  " ",
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque sapiente beatae, autem aperiam optio, vitae eveniet exercitationem nesciunt in quos eos non commodi quam placeat! Dignissimos eaque, ab adipisci ipsam qui repellendus earum deserunt nostrum debitis repudiandae, asperiores consequuntur, rem maxime deleniti sed repellat sit voluptate nisi rerum laborum accusantium.",
  "At last bss itna hi bolna chahege ki - ",
  "I love you😚💗",
  "I miss you😫",
  "I care for you🥺",
  "I am loyal to you🤞",
  "I adore you💝",
  "I cherish you💖",
  "I am fond of you💘",
  "I will be with you forever and ever and ever♾️💗"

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
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth"
        });
        setTimeout(type, 55); //90
      } else {
        textElement.innerHTML += "<br><br>";
        lineIndex++;
        charIndex = 0;
        setTimeout(type, 700); //700
      }
    } else {


      const textElement = document.getElementById("text");

      // Split all lines
      let content = textElement.innerHTML.split("<br><br>");

      // Separate last 9 lines
      const lastLines = content.splice(-9);

      // Rebuild content
      textElement.innerHTML =
        content.join("<br><br>") +
        "<br><br><strong>" + lastLines.join("<br><br>") + "</strong>";

      createHearts();
      createHearts2();
      createHearts3();
      createHearts4();
      createHearts5();
    }
  }

  textElement.innerHTML = "";
  type();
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

function createHearts2() {
  setInterval(() => {
    const heart2 = document.createElement("div");
    heart2.className = "heart2";
    heart2.innerText = "🧡";
    heart2.style.left = Math.random() * 100 + "vw";
    heart2.style.fontSize = (10 + Math.random() * 20) + "px";
    heart2.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart2);

    setTimeout(() => heart2.remove(), 5000);
  }, 300);
}

function createHearts3() {
  setInterval(() => {
    const heart3 = document.createElement("div");
    heart3.className = "heart3";
    heart3.innerText = "🩵";
    heart3.style.left = Math.random() * 100 + "vw";
    heart3.style.fontSize = (10 + Math.random() * 20) + "px";
    heart3.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart3);

    setTimeout(() => heart3.remove(), 5000);
  }, 300);
}

function createHearts4() {
  setInterval(() => {
    const heart4 = document.createElement("div");
    heart4.className = "heart4";
    heart4.innerText = "💚";
    heart4.style.left = Math.random() * 100 + "vw";
    heart4.style.fontSize = (10 + Math.random() * 20) + "px";
    heart4.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart4);

    setTimeout(() => heart4.remove(), 5000);
  }, 300);
}

function createHearts5() {
  setInterval(() => {
    const heart5 = document.createElement("div");
    heart5.className = "heart5";
    heart5.innerText = "💜";
    heart5.style.left = Math.random() * 100 + "vw";
    heart5.style.fontSize = (10 + Math.random() * 20) + "px";
    heart5.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(heart5);

    setTimeout(() => heart5.remove(), 5000);
  }, 300);
}