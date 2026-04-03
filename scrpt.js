let arr = [];
let steps = [];
let currentStep = 0;

function generateArray() {
  arr = [];
  steps = [];
  currentStep = 0;

  for (let i = 0; i < 20; i++) {
    arr.push(Math.floor(Math.random() * 100));
  }

  generateSteps();
  render(arr);
}

function render(array) {
  const container = document.getElementById("array");
  container.innerHTML = "";

  array.forEach(val => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = val * 3 + "px";
    container.appendChild(bar);
  });
}

function saveStep(array) {
  steps.push([...array]);
}

function nextStep() {
  if (steps.length === 0) return;

  if (currentStep < steps.length) {
    render(steps[currentStep]);
    currentStep++;
  }
}

function prevStep() {
  if (steps.length === 0) return;

  if (currentStep > 0) {
    currentStep--;
    render(steps[currentStep]);
  }
}

function autoPlay() {
  if (steps.length === 0) return;

  let speed = document.getElementById("speed").value;

  let interval = setInterval(() => {
    if (currentStep >= steps.length) {
      clearInterval(interval);
    } else {
      render(steps[currentStep]);
      currentStep++;
    }
  }, speed);
}

function generateSteps() {
  steps = [];
  let temp = [...arr];

  let algo = document.getElementById("algo").value;

  if (algo === "bubble") bubbleSort(temp);
  if (algo === "selection") selectionSort(temp);
  if (algo === "insertion") insertionSort(temp);

  console.log("Steps generated:", steps.length); // DEBUG
}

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

// IMPORTANT: run at start
generateArray();