import { sleep } from "./helpers/util.js";
import { SortingAlgo } from "./helpers/sortingAlgo.js";


// import { sleep } from "./helpers.js/util.js";
// import { SortingAlgo } from "./helpers.js/sortingAlgo.js";

let nbars = 10;
const stage = document.getElementById("stage");
const numbersBars = document.getElementById("numbersBars");
const selectAlgo = document.getElementById("selectAlgo");
const generatedBtn = document.getElementById("generatedBtn");
const solveBtn = document.getElementById("solveBtn");
const speedSlider = document.getElementById("speedRange");
const speedValue = document.getElementById("speedValue");

speedSlider.addEventListener("input", () => {
  speedValue.textContent = speedSlider.value;   
});   
   
let bars = [];   
let barsDivs = [];   
const sortingAlgo = new SortingAlgo();   
   
const start = () => {   
  stage.innerHTML = "";
  stage.style.width = `${nbars * 30}px`;

  bars = Array.from({ length: nbars }, () => ({
    width: 20,
    height: Math.floor(Math.random() * 200) + 1
  }));

  barsDivs = bars.map((bar, i) => {
    const div = document.createElement("div");
    div.classList.add("bar");
    div.style.width = `${bar.width}px`;
    div.style.height = `${bar.height}px`;
    div.style.left = `${5 + i * 30}px`;
    stage.appendChild(div);
    return div;
  });
};

start();

async function swapBars(i, j) {
  const delay = parseInt(speedSlider.value);
  barsDivs[i].style.left = `${5 + j * 30}px`;
  barsDivs[j].style.left = `${5 + i * 30}px`;
  barsDivs[i].classList.add("activate");
  barsDivs[j].classList.add("activate");

  await sleep(delay);

  barsDivs[i].classList.remove("activate");
  barsDivs[j].classList.remove("activate");

  [barsDivs[i], barsDivs[j]] = [barsDivs[j], barsDivs[i]];
}

const algorithms = [
  sortingAlgo.bubbleSort,
  sortingAlgo.selectionSort,
  sortingAlgo.insertionSort,
  sortingAlgo.quickSort
];

const solve = async () => {
  const delay = parseInt(speedSlider.value);
  await sleep(delay);

  let isSorted = true;
  for (let i = 0; i < barsDivs.length - 1; i++) {
    const heightA = parseInt(barsDivs[i].style.height);
    const heightB = parseInt(barsDivs[i + 1].style.height);

    barsDivs[i].classList.add("activate");
    barsDivs[i + 1].classList.add("activate");
    await sleep(300);

    if (heightA > heightB) {
      isSorted = false;
      await swapBars(i, i + 1);
      [bars[i], bars[i + 1]] = [bars[i + 1], bars[i]];
    }

    barsDivs[i].classList.remove("activate");
    barsDivs[i + 1].classList.remove("activate");
  }

  if (isSorted) {
    const banner = document.getElementById("sortedBanner");
    banner.classList.remove("hidden");
    setTimeout(() => banner.classList.add("hidden"), 3000);
    return;
  }

  const array = structuredClone(bars.map(el => el.height));
  const swaps = algorithms[selectAlgo.selectedIndex](array);

  for (let swap of swaps) {
    if (swap.firstPosition !== swap.lastPosition) {
      await swapBars(swap.firstPosition, swap.lastPosition);
    }
  }
};

generatedBtn.addEventListener("click", () => {
  nbars = parseInt(numbersBars.value, 10);
  start();
});

solveBtn.addEventListener("click", () => {
  solve();
});
