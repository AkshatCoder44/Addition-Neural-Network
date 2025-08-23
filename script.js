function relu(x) {
  return Math.max(0, x);
}

function reluD(x) {
  return x > 0 ? 1 : 0;
}

// function relu(x) {
//     return 1 / (1 + Math.exp(-x));
// }
// function reluD(x) {
//     let s = relu(x);
//     return s * (1 - s);
// }

let w1 = Math.random();
let w2 = Math.random();
let b1 = Math.random();

let w3 = Math.random();
let w4 = Math.random();
let b2 = Math.random();

let wo1 = Math.random();
let wo2 = Math.random();
let bo = Math.random();

const data = [];
for (let a = 1; a <= 99; a++) {
  for (let b = 1; b <= 99; b++) {
    const sum = a + b;
    if (sum <= 100) {
      data.push([a / 100, b / 100, sum / 100]);
    }
  }
}

const lr = 0.1;
const epochs = 1000;

for (let i = 0; i < epochs; i++) {
  let totalError = 0;

  for (let j = data.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    [data[j], data[k]] = [data[k], data[j]];
  }

  for (let c = 0; c < data.length; c++) {
    const [input1, input2, target] = data[c];

    let z1 = w1 * input1 + w2 * input2 + b1;
    let h1 = relu(z1);

    let z2 = w3 * input1 + w4 * input2 + b2;
    let h2 = relu(z2);

    let zo = h1 * wo1 + h2 * wo2 + bo;
    let output = zo; 

    let error = output - target;
    totalError += error * error;

    let dout = error; 

    wo1 -= lr * dout * h1;
    wo2 -= lr * dout * h2;
    bo  -= lr * dout;

    let dH1 = dout * wo1 * reluD(z1);
    w1 -= lr * dH1 * input1;
    w2 -= lr * dH1 * input2;
    b1 -= lr * dH1;

    let dH2 = dout * wo2 * reluD(z2);
    w3 -= lr * dH2 * input1;
    w4 -= lr * dH2 * input2;
    b2 -= lr * dH2;
  }

  if (i % 500 === 0) {
    console.log(`Epoch ${i} - MSE: ${(totalError / data.length).toFixed(6)}`);
  }
}
document.getElementById('out').textContent = "Trained";
function predict(x1, x2) {
  let h1 = relu(w1 * x1 + w2 * x2 + b1);
  let h2 = relu(w3 * x1 + w4 * x2 + b2);
  let out = h1 * wo1 + h2 * wo2 + bo;
  return out;
}

function out() {
  let l1 = Number(document.getElementById("l1").value)/100;
  let l2 = Number(document.getElementById("l2").value)/100;
  let predicted = predict(l1, l2);
  console.log(l1, l2, predicted)
  document.getElementById('out').innerHTML = `Predicted: ${(predicted * 100).toFixed(2)} <br> Expected: ${((l1 + l2) * 100).toFixed(2)}`;
}
