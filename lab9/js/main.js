// ==========================================
// Завдання 1: Hoisting (підняття змінних)
// ==========================================
console.log("--- Завдання 1 ---");

console.log(a); // undefined (var піднімається на початок області видимості та ініціалізується значенням undefined)
var a = 10;

try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization
} catch (e) {
    console.error("b ->", e.name + ":", e.message);
}
let b = 20;

try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization
} catch (e) {
    console.error("c ->", e.name + ":", e.message);
}
const c = 30;


// ==========================================
// Завдання 2: Область видимості (Scope)
// ==========================================
console.log("--- Завдання 2 ---");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }
    console.log(x); // 5 (var має функціональну область видимості, тому доступна за межами блоку if)

    try {
        console.log(y); // ReferenceError: y is not defined (let має блокову область видимості)
    } catch (e) {
        console.error("y ->", e.name + ":", e.message);
    }

    try {
        console.log(z); // ReferenceError: z is not defined (const має блокову область видимості)
    } catch (e) {
        console.error("z ->", e.name + ":", e.message);
    }
}
testScope();


// ==========================================
// Завдання 3: Приведення типів
// ==========================================
console.log("--- Завдання 3 ---");

console.log(5 + "5");          // "55" (число 5 перетворюється на рядок, відбувається конкатенація)
console.log("5" - 2);          // 3 (рядок "5" перетворюється на число, виконується віднімання)
console.log(true + false);     // 1 (true -> 1, false -> 0; 1 + 0 = 1)
console.log(null + 1);         // 1 (null при числовому перетворенні стає 0; 0 + 1 = 1)
console.log(undefined + 1);    // NaN (undefined при перетворенні в число дає NaN)
console.log(0 == false);       // true (нестроге порівняння з приведенням типів: false -> 0, 0 == 0)
console.log(0 === false);      // false (строге порівняння: різні типи — number та boolean)


// ==========================================
// Завдання 4: Робота з об'єктом у const та Object.freeze()
// ==========================================
console.log("--- Завдання 4 ---");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }
// Пояснення: const забороняє змінювати посилання на сам об'єкт, але НЕ забороняє змінювати його властивості.

try {
    person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable.
} catch (e) {
    console.error("Переприсвоєння person ->", e.name + ":", e.message);
}

// Замороження об'єкта за допомогою Object.freeze()
Object.freeze(person);
person.age = 50;      // Не спрацює (у звичайному режимі просто ігнорується, у 'use strict' буде TypeError)
person.country = "USA"; // Не додасться
delete person.name;   // Не видалиться
console.log("Після Object.freeze:", person); // { name: "John", age: 31, city: "New York" }


// ==========================================
// Завдання 5: Функція checkType(value)
// ==========================================
console.log("--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object" (відома історична особливість JavaScript)