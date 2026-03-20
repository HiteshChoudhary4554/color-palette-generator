const colorFormat = document.querySelector("#format");
const colorTone = document.querySelector("#tone");
const generateBtn = document.querySelector("#generateBtn");
const palette = document.querySelector("#palette");

function randomRgb(tone) {
  let min = 0;
  let max = 255;
  if (tone === "light") {
    min = 150;
  } else if (tone === "dark") {
    max = 150;
  }
  let r = Math.floor(Math.random() * (max - min + 1)) + min;
  let g = Math.floor(Math.random() * (max - min + 1)) + min;
  let b = Math.floor(Math.random() * (max - min + 1)) + min;

  return {
    r,
    g,
    b,
  };
}

function rgbToHex(tone) {
  const rgb = randomRgb(tone);
  const r = rgb.r.toString(16);
  const g = rgb.g.toString(16);
  const b = rgb.b.toString(16);
  return "#" + r + g + b;
}

// Ai generate
function getTextColor(color, format = "rgb") {
  let r, g, b;

  if (format === "hex") {
    // HEX → RGB convert
    color = color.replace("#", "");

    r = parseInt(color.substring(0, 2), 16);
    g = parseInt(color.substring(2, 4), 16);
    b = parseInt(color.substring(4, 6), 16);
  } else {
    // RGB object
    r = color.r;
    g = color.g;
    b = color.b;
  }

  let brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness > 128 ? "black" : "white";
}

function generatePalette() {
  const format = colorFormat.value;
  const tone = colorTone.value;

  palette.innerHTML = "";

  if (format === "hex") {
    for (let i = 0; i < 5; i++) {
      let hex = rgbToHex(tone);
      let div = document.createElement("div");
      div.style.backgroundColor = hex;
      div.innerText = hex;
      let textColor = getTextColor(hex, "hex");
      div.style.color = textColor;
      palette.appendChild(div);
    }
  } else {
    for (let i = 0; i < 5; i++) {
      let rgb = randomRgb(tone);
      let div = document.createElement("div");
      div.style.backgroundColor = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
      div.innerText = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
      let textColor = getTextColor({ r: rgb.r, g: rgb.g, b: rgb.b }, "rgb");
      div.style.color = textColor;
      palette.appendChild(div);
    }
  }
}

generateBtn.addEventListener("click", generatePalette);
