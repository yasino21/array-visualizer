// JavaScript Array Visualizer
// Author: Yasin Zümrüt
// Student of Computer Science
const arrayContainer = document.getElementById("arrayContainer");
const generateArrayBtn = document.getElementById("generateArrayBtn");
const statusText = document.getElementById("statusText");
const sortArrayBtn = document.getElementById("sortArrayBtn");
const algorithmSelect = document.getElementById("algorithmSelect");

let array = [];

function generateArray(size = 8) {
    array = [];

    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * 100) + 10;
        array.push(value);
    }

    renderArray();
}

function renderArray() {
    arrayContainer.innerHTML = "";

    array.forEach(value => {
        const bar = document.createElement("div");
        bar.className = "array-bar";

        bar.style.height = `${value * 2}px`;
        bar.textContent = value;

        arrayContainer.appendChild(bar);
    });
}

generateArrayBtn.addEventListener("click", () => {
    generateArray();
});

async function bubbleSort() {
    generateArrayBtn.disabled = true;
    sortArrayBtn.disabled = true;
    algorithmSelect.disabled = true;
    statusText.textContent = "Bubble Sort läuft...";
    const bars = document.getElementsByClassName("array-bar");

    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            bars[j].classList.add("active");
            bars[j + 1].classList.add("active");

            await sleep(500);

            if (array[j] > array[j + 1]) {
                await animateSwap(j, j + 1);
            }

            bars[j].classList.remove("active");
            bars[j + 1].classList.remove("active");
        }
    }

    markSorted();
    generateArrayBtn.disabled = false;
    sortArrayBtn.disabled = false;
    algorithmSelect.disabled = false;
    statusText.textContent = "Sortierung abgeschlossen ✅";
}

async function selectionSort() {
    generateArrayBtn.disabled = true;
    sortArrayBtn.disabled = true;
    algorithmSelect.disabled = true;
    statusText.textContent = "Selection Sort läuft...";

    const bars = document.getElementsByClassName("array-bar");

    for (let i = 0; i < array.length - 1; i++) {
        let minIndex = i;

        bars[minIndex].classList.add("min");

        for (let j = i + 1; j < array.length; j++) {
            bars[j].classList.add("active");
            await sleep(500);

            if (array[j] < array[minIndex]) {
                bars[minIndex].classList.remove("min");
                minIndex = j;
                bars[minIndex].classList.add("min");
            }

            bars[j].classList.remove("active");
        }

        if (minIndex !== i) {
            bars[minIndex].classList.remove("min");
            await animateSwap(i, minIndex);
        } else {
            bars[minIndex].classList.remove("min");
        }
    }

    markSorted();
    generateArrayBtn.disabled = false;
    sortArrayBtn.disabled = false;
    algorithmSelect.disabled = false;
    statusText.textContent = "Sortierung abgeschlossen ✅";
}

async function insertionSort() {
    generateArrayBtn.disabled = true;
    sortArrayBtn.disabled = true;
    algorithmSelect.disabled = true;
    statusText.textContent = "Insertion Sort läuft...";

    const bars = document.getElementsByClassName("array-bar");

    for (let i = 1; i < array.length; i++) {
        let j = i;

        bars[j].classList.add("current");

        while (j > 0 && array[j] < array[j - 1]) {
            bars[j - 1].classList.add("active");
            await sleep(500);

            await animateSwap(j - 1, j);

            bars[j - 1].classList.remove("active");
            bars[j].classList.remove("current");

            j--;
            bars[j].classList.add("current");
        }

        bars[j].classList.remove("current");
    }

    markSorted();
    generateArrayBtn.disabled = false;
    sortArrayBtn.disabled = false;
    algorithmSelect.disabled = false;
    statusText.textContent = "Sortierung abgeschlossen ✅";
}

generateArray();

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function markSorted() {
    const bars = document.getElementsByClassName("array-bar");
    for (let bar of bars) {
        bar.classList.add("sorted");
    }
}

async function animateSwap(index1, index2) {
    const bars = document.getElementsByClassName("array-bar");

    const bar1 = bars[index1];
    const bar2 = bars[index2];

    const distance = bar2.offsetLeft - bar1.offsetLeft;

    bar1.style.transform = `translateX(${distance}px)`;
    bar2.style.transform = `translateX(${-distance}px)`;

    await sleep(300);

    bar1.style.transform = "";
    bar2.style.transform = "";

    [array[index1], array[index2]] = [array[index2], array[index1]];

    renderArray();
}

sortArrayBtn.addEventListener("click", async () => {
  const algo = algorithmSelect.value;

  if (algo === "bubble") await bubbleSort();
  if (algo === "selection") await selectionSort();
  if (algo === "insertion") await insertionSort();
});