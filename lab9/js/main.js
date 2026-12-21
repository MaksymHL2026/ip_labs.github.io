/*
    Лабораторна робота №9
    Кожне завдання виконується у власній функції, щоб змінні не заважали одна одній.
    Рядки, які викликають помилку, обгорнуті в try...catch, щоб код виконувався далі.
*/

// ===== Завдання 1: hoisting =====
console.log("--- Завдання 1 ---");

function task1() {
    console.log(a); // undefined: оголошення var піднімається і отримує значення undefined
    var a = 10;

    try {
        console.log(b); // ReferenceError: Cannot access 'b' before initialization
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }
    let b = 20; // let піднімається, але недоступна до цього рядка

    try {
        console.log(c); // ReferenceError: Cannot access 'c' before initialization
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }
    const c = 30; // const поводиться так само, як let
}

task1();

// ===== Завдання 2: область видимості =====
console.log("--- Завдання 2 ---");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x); // 5: var має функціональну область видимості

    try {
        console.log(y); // ReferenceError: y is not defined (let видно лише в блоці if)
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }

    try {
        console.log(z); // ReferenceError: z is not defined (const видно лише в блоці if)
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }
}

testScope();

// ===== Завдання 3: приведення типів =====
console.log("--- Завдання 3 ---");

console.log(5 + "5"); // "55": число перетворюється на рядок
console.log("5" - 2); // 3: рядок перетворюється на число
console.log(true + false); // 1: true стає 1, false стає 0
console.log(null + 1); // 1: null стає 0
console.log(undefined + 1); // NaN: undefined перетворюється на NaN
console.log(0 == false); // true: нестроге порівняння приводить false до 0
console.log(0 === false); // false: строге порівняння враховує тип

// ===== Завдання 4: const та об'єкти =====
console.log("--- Завдання 4 ---");

function task4() {
    const person = {
        name: "John",
        age: 30
    };

    person.age = 31; // працює: const не забороняє змінювати властивості
    person.city = "New York"; // працює: можна додати нову властивість

    console.log(person); // {name: "John", age: 31, city: "New York"}

    try {
        person = { name: "Alice", age: 25 }; // не спрацює: const не можна переприсвоїти
    } catch (error) {
        console.log(`${error.name}: ${error.message}`); // TypeError: Assignment to constant variable.
    }

    // Робимо об'єкт незмінним
    Object.freeze(person);

    person.age = 40; // зміна ігнорується (у strict mode буде TypeError)
    person.country = "USA"; // нова властивість не додається
    delete person.name; // властивість не видаляється

    console.log(person); // {name: "John", age: 31, city: "New York"}
    console.log(Object.isFrozen(person)); // true
}

task4();

// ===== Завдання 5: визначення типу =====
console.log("--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object": відома особливість JavaScript
