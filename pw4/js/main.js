// Практична робота №4, варіант 2: онлайн-магазин

// Спільний прототип із загальними методами
function Entity(name) {
    this.name = name;
}
Entity.prototype.getInfo = function () {
    return this.name;
};
Entity.prototype.print = function () {
    console.log(this.getInfo());
};

// Product: назва, ціна, категорія
function Product(name, price, category) {
    Entity.call(this, name);
    this.price = price;
    this.category = category;
}
Product.prototype = Object.create(Entity.prototype);
Product.prototype.constructor = Product;
Product.prototype.getInfo = function () {
    return `${this.name} (${this.category}): ${this.price} грн`;
};

// Order: список товарів, загальна сума, додавання товару
function Order(number) {
    Entity.call(this, `Замовлення №${number}`);
    this.products = [];
    this.total = 0;
}
Order.prototype = Object.create(Entity.prototype);
Order.prototype.constructor = Order;
Order.prototype.addProduct = function (product) {
    this.products.push(product);
    this.total += product.price;
};
Order.prototype.getInfo = function () {
    const list = this.products.map((product) => "  - " + product.getInfo()).join("\n");
    return `${this.name}\n${list}\n  Загальна сума: ${this.total} грн`;
};

// Customer: ім'я, список замовлень, перегляд замовлень
function Customer(name) {
    Entity.call(this, name);
    this.orders = [];
}
Customer.prototype = Object.create(Entity.prototype);
Customer.prototype.constructor = Customer;
Customer.prototype.addOrder = function (order) {
    this.orders.push(order);
};
Customer.prototype.viewOrders = function () {
    console.log(`Замовлення покупця ${this.name}:`);
    if (this.orders.length === 0) {
        console.log("Замовлень ще немає.");
        return;
    }
    this.orders.forEach((order) => order.print());
};

// ===== Перевірка роботи =====
const laptop = new Product("Ноутбук", 28000, "Комп'ютери");
const mouse = new Product("Мишка", 600, "Аксесуари");
const headphones = new Product("Навушники", 1900, "Аудіо");

const order1 = new Order(1);
order1.addProduct(laptop);
order1.addProduct(mouse);

const order2 = new Order(2);
order2.addProduct(headphones);

const customer = new Customer("Олена");
customer.viewOrders(); // Замовлень ще немає
customer.addOrder(order1);
customer.addOrder(order2);
customer.viewOrders();

laptop.print(); // метод print успадкований від Entity
console.log(laptop instanceof Entity); // true
