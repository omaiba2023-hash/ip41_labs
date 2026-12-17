// ==========================================
// Завдання 1: Hoisting (підняття змінних)
// ==========================================
console.log("--- Завдання 1 ---");

console.log(a);
var a = 10;

try {
    console.log(b); 
} catch (e) {
    console.error("b ->", e.name + ":", e.message);
}
let b = 20;

try {
    console.log(c); 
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
    console.log(x); 

    try {
        console.log(y); 
    } catch (e) {
        console.error("y ->", e.name + ":", e.message);
    }

    try {
        console.log(z); 
    } catch (e) {
        console.error("z ->", e.name + ":", e.message);
    }
}
testScope();


// ==========================================
// Завдання 3: Приведення типів
// ==========================================
console.log("--- Завдання 3 ---");

console.log(5 + "5");          
console.log("5" - 2);         
console.log(true + false);     
console.log(null + 1);         
console.log(undefined + 1);    
console.log(0 == false);       
console.log(0 === false);      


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
console.log(person); 


try {
    person = { name: "Alice", age: 25 }; 
} catch (e) {
    console.error("Переприсвоєння person ->", e.name + ":", e.message);
}

Object.freeze(person);
person.age = 50;      
person.country = "USA"; 
delete person.name;   
console.log("Після Object.freeze:", person); 


// ==========================================
// Завдання 5: Функція checkType(value)
// ==========================================
console.log("--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));      
console.log(checkType("Hello")); 
console.log(checkType(null));    