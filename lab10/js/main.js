// Лабораторна робота №10, варіант 2

// Запитує число, доки не буде введено правильне значення.
// Повертає null, якщо натиснуто "Скасувати".
function readNumber(message, isValid = Number.isFinite) {
    let input;
    let number;

    do {
        input = prompt(message);
        if (input === null) {
            return null;
        }
        number = input.trim() === "" ? NaN : Number(input);
        if (!isValid(number)) {
            alert("Некоректне значення, спробуйте ще раз.");
        }
    } while (!isValid(number));

    return number;
}

const isPositiveInteger = (value) => Number.isInteger(value) && value > 0;

// ===== Завдання 1: матриця з 1 та 0 розміром n*n =====
function task1() {
    const n = readNumber("Завдання 1. Введіть розмір матриці n:", isPositiveInteger);
    if (n === null) return;

    console.log(`--- Завдання 1: матриця ${n}x${n} ---`);
    let matrix = "";

    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            row.push((i + j) % 2 === 0 ? 1 : 0);
        }
        matrix += row.join(" ") + "\n";
    }

    console.log(matrix);
}

// ===== Завдання 2: S = a + a*r + a*r^2 + ... + a*r^(n-1) =====
function task2() {
    const a = readNumber("Завдання 2. Введіть перший елемент a:");
    if (a === null) return;
    const r = readNumber("Введіть співвідношення r:");
    if (r === null) return;
    const n = readNumber("Введіть кількість членів n:", isPositiveInteger);
    if (n === null) return;

    const terms = [];
    let term = a;
    let sum = 0;

    for (let i = 0; i < n; i++) {
        terms.push(term);
        sum += term;
        term *= r;
    }

    console.log("--- Завдання 2 ---");
    console.log(`Ряд: ${terms.join(", ")}`);
    console.log(`Сума ряду: ${sum}`);
}

// ===== Завдання 3: калькулятор (while(true) та switch) =====
function task3() {
    console.log("--- Завдання 3: калькулятор ---");

    while (true) {
        const input = prompt("Введіть операцію (+, -, *, /, %) або end для виходу:");
        if (input === null || input.trim() === "end") {
            console.log("Калькулятор завершив роботу.");
            break;
        }

        const operation = input.trim();
        if (!["+", "-", "*", "/", "%"].includes(operation)) {
            alert("Невідома операція.");
            continue;
        }

        const x = readNumber("Введіть перше число:");
        if (x === null) continue;
        const y = readNumber("Введіть друге число:");
        if (y === null) continue;

        let result;
        switch (operation) {
            case "+":
                result = x + y;
                break;
            case "-":
                result = x - y;
                break;
            case "*":
                result = x * y;
                break;
            case "/":
                result = y === 0 ? "ділення на нуль неможливе" : x / y;
                break;
            case "%":
                result = y === 0 ? "ділення на нуль неможливе" : x % y;
                break;
        }

        console.log(`${x} ${operation} ${y} = ${result}`);
        alert(`Результат: ${result}`);
    }
}

task1();
task2();
task3();
