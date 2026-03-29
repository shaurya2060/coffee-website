
const images = [
  "img1.png",
  "img2.png",
  "img3.png",
  "img4.png",
  "img5.png"
];

let index = 0;
const img = document.getElementById("coffeeImg");

setInterval(() => {
  index = (index + 1) % images.length;
  img.src = images[index];
}, 4000);

const container = document.getElementById("cardContainer");

const data = [
  {
    title: "Latte",
    img: "download (33).jpeg",
    desc: "Creamy espresso with steamed milk"
  },
  {
    title: "Burger",
    img: "download (34).jpeg",
    desc: "Juicy grilled burger with cheese"
  },
  {
    title: "Fruits",
    img: "download (35).jpeg",
    desc: "Fresh and healthy fruits"
  }
];


