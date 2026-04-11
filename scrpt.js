let arr = [];
let steps = [];
let currentStep = 0;
let interval = null;

  function render(array) {
  const container = document.getElementById("array");
  container.innerHTML = "";

  array.forEach(val => {
    const bar = document.createElement("div");
    bar.classList.add("bar");

    bar.style.height = val * 3 + "px";

    // CREATE TEXT
    const label = document.createElement("span");
    label.innerText = val;

    bar.appendChild(label);

    container.appendChild(bar);
  });
}

  array.forEach(val => {
    const bar = document.createElement("div");
    bar.classList.add("bar");

    bar.style.height = val * 3 + "px";

    // CREATE TEXT
    const label = document.createElement("span");
    label.innerText = val;

    bar.appendChild(label);

    container.appendChild(bar);
  });


function saveStep(a) {
  steps.push([...a]);
}

function updateStep() {
  document.getElementById("stepCount").innerText = currentStep;
}

function generateArray() {
  arr = [];
  for (let i = 0; i < 15; i++) {
    arr.push(Math.floor(Math.random() * 100));
  }
  currentStep = 0;
  generateSteps();
  render(arr);
  updateStep();
}

function useUserArray() {
  let input = document.getElementById("userInput").value;

  arr = input.split(",").map(x => parseInt(x.trim()));
  arr = arr.filter(x => !isNaN(x));

  currentStep = 0;
  generateSteps();
  render(arr);
  updateStep();
}

function nextStep() {
  if (currentStep < steps.length) {
    render(steps[currentStep]);
    currentStep++;
    updateStep();
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    render(steps[currentStep]);
    updateStep();
  }
}

function autoPlay() {
  let speed = document.getElementById("speed").value;

  interval = setInterval(() => {
    if (currentStep >= steps.length) {
      clearInterval(interval);
    } else {
      render(steps[currentStep]);
      currentStep++;
      updateStep();
    }
  }, speed);
}

function pause() {
  clearInterval(interval);
}

function generateSteps() {
  steps = [];
  let temp = [...arr];

  let algo = document.getElementById("algo").value;

  if (algo === "bubble") bubbleSort(temp);
  if (algo === "selection") selectionSort(temp);
  if (algo === "insertion") insertionSort(temp);
}

/* SORTING ALGORITHMS */

function bubbleSort(a) {
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        saveStep(a);
      }
    }
  }
}

function selectionSort(a) {
  for (let i = 0; i < a.length; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]];
      saveStep(a);
    }
  }
}

function insertionSort(a) {
  for (let i = 1; i < a.length; i++) {
    let key = a[i];
    let j = i - 1;

    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
      saveStep(a);
    }

    a[j + 1] = key;
    saveStep(a);
  }
}

generateArray();
