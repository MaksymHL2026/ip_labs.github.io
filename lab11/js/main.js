// Лабораторна робота №11, варіант 2

// Завдання 1: іменована функція
function findMax(a, b) {
    return a > b ? a : b;
}
console.log("Завдання 1:", findMax(7, 12)); // 12

// Завдання 2: функціональний вираз
const subtract = function (a, b) {
    return a - b;
};
console.log("Завдання 2:", subtract(10, 4)); // 6

// Завдання 3: стрілкова функція
const sqrt = (n) => Math.sqrt(n);
console.log("Завдання 3:", sqrt(81)); // 9

// Завдання 4: рекурсія, сума перших n членів геометричної прогресії
function geometricProgression(n, a, r) {
    if (n <= 0) {
        return 0; // базовий випадок
    }
    return a + geometricProgression(n - 1, a * r, r);
}
console.log("Завдання 4:", geometricProgression(5, 2, 3)); // 242

// Завдання 5: замикання
function createDivider(divisor) {
    return function (number) {
        return number / divisor; // divisor зберігається в замиканні
    };
}
const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);
console.log("Завдання 5:", divideBy2(20), divideBy5(20)); // 10 4

// Завдання 6*: колбек для елементів множини Set
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

const numbers = new Set([1, 2, 3, 3, 4]); // повторне значення 3 не додається
console.log("Завдання 6:");
processSet(numbers, (element) => console.log(`${element} у квадраті = ${element ** 2}`));
