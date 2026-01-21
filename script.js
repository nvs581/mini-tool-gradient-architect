let colors = [
  { id: 1, hex: "#6a11cb" },
  { id: 2, hex: "#2575fc" },
];

function renderInputs() {
  const container = document.getElementById("colorsContainer");
  const type = document.getElementById("gradientType").value;
  document.getElementById("angleContainer").style.display =
    type === "linear" ? "block" : "none";

  container.innerHTML = "";
  colors.forEach((c, index) => {
    const div = document.createElement("div");
    div.className = "color-row";
    div.innerHTML = `
          <input type="color" value="${
            c.hex
          }" oninput="updateColor(${index}, this.value)">
          <code style="color: #666; flex: 1;">${c.hex.toUpperCase()}</code>
          ${
            colors.length > 2
              ? `<button class="btn-del" onclick="removeColor(${index})">×</button>`
              : ""
          }
        `;
    container.appendChild(div);
  });
  updateGradient();
}

function addColor() {
  const randomHex =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");
  colors.push({ id: Date.now(), hex: randomHex });
  renderInputs();
}

function removeColor(index) {
  colors.splice(index, 1);
  renderInputs();
}

function updateColor(index, val) {
  colors[index].hex = val;
  updateGradient();
}

function randomizeAll() {
  colors = colors.map(() => ({
    id: Math.random(),
    hex:
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0"),
  }));
  renderInputs();
}

function updateGradient() {
  const type = document.getElementById("gradientType").value;
  const angle = document.getElementById("angle").value;
  const colorStr = colors.map((c) => c.hex).join(", ");

  document.getElementById("angleVal").innerText = angle;

  const grad =
    type === "linear"
      ? `linear-gradient(${angle}deg, ${colorStr})`
      : `radial-gradient(circle, ${colorStr})`;

  document.getElementById("preview").style.background = grad;
  document.getElementById("cssCode").innerText = `background: ${grad};`;
}

function copyCode() {
  navigator.clipboard.writeText(document.getElementById("cssCode").innerText);
  const btn = document.querySelector(".btn-copy");
  btn.innerText = "Copied!";
  setTimeout(() => (btn.innerText = "Copy CSS"), 1500);
}

function exportSVG() {
  const type = document.getElementById("gradientType").value;
  const angle = document.getElementById("angle").value;

  // Simple SVG generation logic
  let stops = colors
    .map(
      (c, i) =>
        `<stop offset="${(i / (colors.length - 1)) * 100}%" stop-color="${
          c.hex
        }" />`
    )
    .join("");

  const gradElem =
    type === "linear"
      ? `<linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%" gradientTransform="rotate(${angle})">${stops}</linearGradient>`
      : `<radialGradient id="g" cx="50%" cy="50%" r="50%">${stops}</radialGradient>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500"><defs>${gradElem}</defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`;

  const blob = new Blob([svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "gradient.svg";
  a.click();
}

renderInputs();
