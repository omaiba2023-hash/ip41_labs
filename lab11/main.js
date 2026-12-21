 function print(text) {
  console.log(text);
  document.getElementById("output").textContent += text + "\n";
}

// 1. Іменована функція: максимум
function findMax(a, b) {
  return a > b ? a : b;
}
// 2. Функціональний вираз
const subtract = function (a, b) {
  return a - b;
};
// 3. Стрілкова функція
const sqrt = n => Math.sqrt(n);
// 4. Рекурсія: геометрична прогресія
function geometricProgression(n, a, r) {
  if (n <= 0) return 0;
  return a + r * geometricProgression(n - 1, a, r);
}
// 5. Замикання
function createDivider(divisor) {
  return number => number / divisor;
}

print(`findMax(8, 15) = ${findMax(8, 15)}`);
print(`subtract(20, 7) = ${subtract(20, 7)}`);
print(`sqrt(144) = ${sqrt(144)}`);
print(`geometricProgression(5, 1, 2) = ${geometricProgression(5, 1, 2)}`);
print(`createDivider(4)(100) = ${createDivider(4)(100)}`);

// Завдання 6: колбек для елементів Set
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}
processSet(new Set([1, 2, 3, 2, 1]), x => print(`Квадрат ${x} = ${x * x}`));
