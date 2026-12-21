 function print(text) {
  console.log(text);
  document.getElementById("output").textContent += text + "\n";
}

 const entity = {
  describe() {
    return `${this.constructor.name}: ${this.name || this.title}`;
  }
};

function Product(name, price, category) {
  this.name = name;
  this.price = price;
  this.category = category;
}
function Order(title) {
  this.title = title;
  this.products = [];
  this.total = 0;
}
function Customer(name) {
  this.name = name;
  this.orders = [];
}

 [Product, Order, Customer].forEach(Type => {
  Type.prototype = Object.create(entity);
  Type.prototype.constructor = Type;
});

Order.prototype.addProduct = function (product) {
  this.products.push(product);
  this.total += product.price;
};
Customer.prototype.addOrder = function (order) {
  this.orders.push(order);
};
Customer.prototype.viewOrders = function () {
  return this.orders
    .map(o => `${o.title}: ${o.products.map(p => p.name).join(", ")} (${o.total} грн)`)
    .join("\n");
};

// Тестові об'єкти
const laptop = new Product("Ноутбук", 25000, "Техніка");
const mouse = new Product("Мишка", 500, "Аксесуари");
const order = new Order("Замовлення №1");
order.addProduct(laptop);
order.addProduct(mouse);
const customer = new Customer("Олена");
customer.addOrder(order);

print(laptop.describe());
print(customer.describe());
print(customer.viewOrders());
