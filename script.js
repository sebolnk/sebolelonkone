// Go to payment page
function goToPayment() {
    window.location.href = "payment.html";
}

// Show total on payment page
function loadPayment() {
    let total = localStorage.getItem("total");
    if (document.getElementById("amount")) {
        document.getElementById("amount").innerHTML =
            "Total to Pay: " + total;
    }
}

// Complete payment
function completePayment() {
    alert("✅ Payment Successful!");

    localStorage.removeItem("cart");
    window.location.href = "index.html";
}
// Prices in Maluti
function getPrice(product) {
    switch(product) {
        case "bowl":
            return 100;
        case "bottle":
            return 80;
        default:
            return 0;
    }
}

// Auto calculate total
function calculateTotal() {
    let product = document.getElementById("product").value;
    let quantity = document.getElementById("quantity").value;

    let price = getPrice(product);
    let delivery = 30;

    let total = (price * quantity) + delivery;

    document.getElementById("total").innerHTML =
        "Total: M" + total;
}

// Submit order
function submitOrder() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    alert("✅ Thank you " + name + "! Your order is successful.");
}

// Run calculation on load
window.onload = calculateTotal;
// Save data before payment
function goToPayment() {
    let name = document.getElementById("name").value;

    if(name === ""){
        alert("Enter name!");
        return;
    }

    localStorage.setItem("customerName", name);
    window.location.href = "payment.html";
}

// Load payment data
function loadPayment() {
    let total = localStorage.getItem("total");
    let name = localStorage.getItem("customerName");

    document.getElementById("amount").innerHTML =
        "Total: " + total;

    document.getElementById("custName").value = name;
    document.getElementById("custTotal").value = total.replace("M","");
}

// Set payment method
function setPayment() {
    let payment = document.getElementById("paymentMethod").value;
    document.getElementById("custPayment").value = payment;
}

window.onload = loadPayment;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Load cart
function loadCart() {
    let table = document.getElementById("cartTable");

    if (!table) return;

    cart.forEach((item, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = item.name;
        row.insertCell(1).innerHTML = "M" + item.price;

        let btn = document.createElement("button");
        btn.innerText = "Remove";
        btn.onclick = () => removeItem(index);

        row.insertCell(2).appendChild(btn);
    });

    calculateTotal();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Calculate total
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    total += 30; // delivery

    document.getElementById("total").innerHTML =
        "Total: M" + total;
localStorage.setItem("total", "M" + total);
}

// Submit order
function submitOrder() {
    let name = document.getElementById("name").value;
    let payment = document.getElementById("payment").value;

    if (name === "") {
        alert("Enter your name!");
        return;
    }

    let message = "🔥 Order placed by " + name + "\n";
    message += "Payment Method: " + payment + "\n";
    message += document.getElementById("total").innerText;

    alert(message);

    localStorage.removeItem("cart");
    location.reload();
}
// Load cart when page opens
window.onload = loadCart;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Load cart
function loadCart() {
    let table = document.getElementById("cartTable");

    if (!table) return;

    cart.forEach((item, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = item.name;
        row.insertCell(1).innerHTML = "M" + item.price;

        let btn = document.createElement("button");
        btn.innerText = "Remove";
        btn.onclick = () => removeItem(index);

        row.insertCell(2).appendChild(btn);
    });

    calculateTotal();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Calculate total
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    total += 30; // delivery

    document.getElementById("total").innerHTML =
        "Total: M" + total;
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Load cart
function loadCart() {
    let table = document.getElementById("cartTable");

    if (!table) return;

    cart.forEach((item, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = item.name;
        row.insertCell(1).innerHTML = "M" + item.price;

        let btn = document.createElement("button");
        btn.innerText = "Remove";
        btn.onclick = () => removeItem(index);

        row.insertCell(2).appendChild(btn);
    });

    calculateTotal();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Calculate total
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    total += 30; // delivery

    document.getElementById("total").innerHTML =
        "Total: M" + total;
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Load cart
function loadCart() {
    let table = document.getElementById("cartTable");

    if (!table) return;

    cart.forEach((item, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = item.name;
        row.insertCell(1).innerHTML = "M" + item.price;

        let btn = document.createElement("button");
        btn.innerText = "Remove";
        btn.onclick = () => removeItem(index);

        row.insertCell(2).appendChild(btn);
    });

    calculateTotal();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Calculate total
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    total += 30; // delivery

    document.getElementById("total").innerHTML =
        "Total: M" + total;
}

// Submit order
function submitOrder() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Enter your name!");
        return;
    }

    alert("🔥 Order placed by " + name + "\nTotal: " +
        document.getElementById("total").innerText);

    localStorage.removeItem("cart");
    location.reload();
}

// Load cart when page opens
window.onload = loadCart;let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Load cart
function loadCart() {
    let table = document.getElementById("cartTable");

    if (!table) return;

    cart.forEach((item, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = item.name;
        row.insertCell(1).innerHTML = "M" + item.price;

        let btn = document.createElement("button");
        btn.innerText = "Remove";
        btn.onclick = () => removeItem(index);

        row.insertCell(2).appendChild(btn);
    });

    calculateTotal();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Calculate total
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    total += 30; // delivery

    document.getElementById("total").innerHTML =
        "Total: M" + total;
}

// Submit order
function submitOrder() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Enter your name!");
        return;
    }

    alert("🔥 Order placed by " + name + "\nTotal: " +
        document.getElementById("total").innerText);

    localStorage.removeItem("cart");
    location.reload();
}

// Load cart when page opens
window.onload = loadCart;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Load cart
function loadCart() {
    let table = document.getElementById("cartTable");

    if (!table) return;

    cart.forEach((item, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = item.name;
        row.insertCell(1).innerHTML = "M" + item.price;

        let btn = document.createElement("button");
        btn.innerText = "Remove";
        btn.onclick = () => removeItem(index);

        row.insertCell(2).appendChild(btn);
    });

    calculateTotal();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Calculate total
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    total += 30; // delivery

    document.getElementById("total").innerHTML =
        "Total: M" + total;
}

// Submit order
function submitOrder() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Enter your name!");
        return;
    }

    alert("🔥 Order placed by " + name + "\nTotal: " +
        document.getElementById("total").innerText);

    localStorage.removeItem("cart");
    location.reload();
}

// Load cart when page opens
window.onload = loadCart;