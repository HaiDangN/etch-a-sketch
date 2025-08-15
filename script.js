let squaresTall = 16;
let squaresWide = 16;

const GRID_SIZE = 700;

// Helper functions:

const rand255 = () => Math.floor(Math.random() * 256);
const randRgb = () => `rgb(${rand255()}, ${rand255()}, ${rand255()})`;
const askInt = (msg, def) => {
  // If user leaves blank or cancels, assign it an empty string
  const input = parseInt(prompt(msg) ?? "", 10);
  // Clamp from 1 to 100
  return Number.isFinite(input) ? Math.min(100, Math.max(1, input)) : def;
};

function main() {
  const dimensionButton = document.querySelector(".change-dimensions");
  dimensionButton.addEventListener("click", changeDimensions());
  createGrid();
}
function createGrid() {
  const existingGrid = document.querySelector(".grid");
  if (existingGrid) existingGrid.remove();

  const grid = document.createElement("div");
  grid.className = "grid";
  for (let i = 0; i < squaresTall; i++) {
    const row = document.createElement("div");
    row.className = "row";
    for (let j = 0; j < squaresWide; j++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.style.width = GRID_SIZE / squaresWide + "px";
      cell.style.height = GRID_SIZE / squaresTall + "px";
      cell.addEventListener("mouseenter", () => {
        if (cell.style.backgroundColor) {
          // Cap opacity
          cell.style.opacity = Math.min(
            1,
            parseFloat(cell.style.opacity) + 0.1
          );
        } else {
          cell.style.backgroundColor = randRgb();
          cell.style.opacity = 0.1;
        }
      });
      row.appendChild(cell);
    }
    grid.appendChild(row);
  }
  document.querySelector("body").appendChild(grid);
}
function changeDimensions() {
  squaresTall = askInt(
    "How many squares tall do you want the canvas to be?",
    squaresTall
  );
  squaresWide = askInt("How many squares wide?", squaresWide);

  createGrid();
}
main();
