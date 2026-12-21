// Вивід у консоль і на сторінку
function print(text) {
  console.log(text);
  document.getElementById("output").textContent += text + "\n";
}

// Завдання 1: матриця з 1 та 0
const n = Number(prompt("Матриця: введіть n", "5"));
for (let i = 0; i < n; i++) {
  const row = [];
  for (let j = 0; j < n; j++) row.push((i + j) % 2 === 0 ? 1 : 0);
  print(row.join(" "));
}

// Завдання 2: S = a + a*r + ... + a*r^(n-1)
const a = Number(prompt("Перший елемент a", "1"));
const r = Number(prompt("Співвідношення r", "2"));
const count = Number(prompt("Кількість членів n", "5"));
let term = a, sum = 0;
const terms = [];
for (let i = 0; i < count; i++) {
  terms.push(term);
  sum += term;
  term *= r;
}
print(`S = ${terms.join(" + ")} = ${sum}`);

// Завдання 3: калькулятор (вихід: "end")
while (true) {
  const op = prompt("Операція (+, -, *, /, %) або end");
  if (op === null || op === "end") break;
  const x = Number(prompt("Перше число"));
  const y = Number(prompt("Друге число"));
  let result;
  switch (op) {
    case "+": result = x + y; break;
    case "-": result = x - y; break;
    case "*": result = x * y; break;
    case "/": result = y !== 0 ? x / y : "ділення на нуль"; break;
    case "%": result = y !== 0 ? x % y : "ділення на нуль"; break;
    default: result = "невідома операція";
  }
  alert(result);
  print(`${x} ${op} ${y} => ${result}`);
}
print("Роботу завершено");
