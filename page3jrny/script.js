
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
  update();
});

/* DATA */
const data = [
  {
    type: "image",
    src: "img/1.png",
    title: "DATE 🗓️",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium laborum sapiente voluptatem veritatis minima dolor eius officia nulla, ex vitae consequuntur, aspernatur ad et repudiandae."
  },
  {
    type: "image",
    src: "img/2.png",
    title: "DATE 🗓️",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium laborum sapiente voluptatem veritatis minima dolor eius officia nulla, ex vitae consequuntur, aspernatur ad et repudiandae."
  },
  {
    type: "image",
    src: "img/3.png",
    title: "DATE 🗓️",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium laborum sapiente voluptatem veritatis minima dolor eius officia nulla, ex vitae consequuntur, aspernatur ad et repudiandae."
  },
  {
    type: "image",
    src: "img/4.png",
    title: "DATE 🗓️",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium laborum sapiente voluptatem veritatis minima dolor eius officia nulla, ex vitae consequuntur, aspernatur ad et repudiandae."
  },
  {
    type: "image",
    src: "img/5.png",
    title: "DATE 🗓️",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium laborum sapiente voluptatem veritatis minima dolor eius officia nulla, ex vitae consequuntur, aspernatur ad et repudiandae."
  }
];

let i = 0;
let locked = false;

/* UPDATE FUNCTION */
function update() {
  if (locked) return;
  locked = true;

  const container = document.getElementById("mediaContainer");
  const title = document.getElementById("title");
  const text = document.getElementById("text");

  // fade out
  container.style.opacity = 0;
  title.style.opacity = 0;
  text.style.opacity = 0;

  setTimeout(() => {
    const item = data[i];

    // clear previous
    container.innerHTML = "";

    if (item.type === "image") {
      const img = document.createElement("img");
      img.src = item.src;
      img.style.width = "100%";
      img.style.borderRadius = "15px";
      container.appendChild(img);
    }

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.style.width = "100%";
      video.style.borderRadius = "15px";
      container.appendChild(video);
    }

    title.innerText = item.title;
    text.innerText = item.text;

    // fade in
    container.style.opacity = 1;
    title.style.opacity = 1;
    text.style.opacity = 1;

    locked = false;
  }, 400);


  // show final button at last memory
  if (i === data.length - 1) {
    document.getElementById("finalBtn").style.display = "block";
  }
}

/* NAVIGATION */
function next() {
  if (i < data.length - 1) {
    i++;
    update();
  }
}

function prev() {
  if (i > 0) {
    i--;
    update();
  }
}

function goNext() {
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "../vpage2/surprise.html";
  }, 600);
}
