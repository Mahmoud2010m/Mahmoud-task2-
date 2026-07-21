const products = [
    
    { id: 1, name: "Apple", category: "Fruits", price: 20, stock: 15 },
    { id: 2, name: "Banana", category: "Fruits", price: 10, stock: 20 },
    { id: 3, name: "Orange", category: "Fruits", price: 15, stock: 25 },
    { id: 4, name: "Strawberry", category: "Fruits", price: 30, stock: 12 },
    { id: 5, name: "Mango", category: "Fruits", price: 40, stock: 8 },
    { id: 6, name: "Grape", category: "Fruits", price: 25, stock: 18 },
    { id: 7, name: "Watermelon", category: "Fruits", price: 50, stock: 6 },
    { id: 8, name: "Peach", category: "Fruits", price: 35, stock: 14 },
    { id: 9, name: "Pineapple", category: "Fruits", price: 45, stock: 10 },
    { id: 10, name: "Kiwi", category: "Fruits", price: 55, stock: 15 },

    
    { id: 11, name: "Milk", category: "Dairy", price: 35, stock: 10 },
    { id: 12, name: "Cheese", category: "Dairy", price: 60, stock: 8 },
    { id: 13, name: "Yogurt", category: "Dairy", price: 12, stock: 30 },
    { id: 14, name: "Butter", category: "Dairy", price: 80, stock: 12 },
    { id: 15, name: "Cream", category: "Dairy", price: 45, stock: 15 },
    { id: 16, name: "Sour Cream", category: "Dairy", price: 25, stock: 20 },
    { id: 17, name: "Mozzarella", category: "Dairy", price: 70, stock: 10 },
    { id: 18, name: "Feta Cheese", category: "Dairy", price: 50, stock: 14 },
    { id: 19, name: "Milkshake", category: "Dairy", price: 30, stock: 16 },
    { id: 20, name: "Condensed Milk", category: "Dairy", price: 40, stock: 11 },

    
    { id: 21, name: "Bread", category: "Bakery", price: 25, stock: 12 },
    { id: 22, name: "Cake", category: "Bakery", price: 90, stock: 5 },
    { id: 23, name: "Croissant", category: "Bakery", price: 15, stock: 25 },
    { id: 24, name: "Cupcake", category: "Bakery", price: 20, stock: 18 },
    { id: 25, name: "Muffin", category: "Bakery", price: 18, stock: 22 },
    { id: 26, name: "Cookie", category: "Bakery", price: 8, stock: 50 },
    { id: 27, name: "Bagel", category: "Bakery", price: 12, stock: 30 },
    { id: 28, name: "Donut", category: "Bakery", price: 14, stock: 24 },
    { id: 29, name: "Pancake", category: "Bakery", price: 22, stock: 15 },
    { id: 30, name: "Waffle", category: "Bakery", price: 26, stock: 12 }
];



let cart = [];

function startFastShopping() {
    cart = [];
    let continueShopping = true;

    while (continueShopping) {
        const categoryChoice = Number(prompt(
            `Choose a Category:

    1- Fruits
    2- Dairy
    3- Bakery`
        ));

        let category = "";

        if (categoryChoice === 1) {
            category = "Fruits";
        } else if (categoryChoice === 2) {
            category = "Dairy";
        } else if (categoryChoice === 3) {
            category = "Bakery";
        } else {
            alert("Invalid Category");
            continue;
        }

        const filteredProducts = products.filter(product => product.category === category);
        let message = "Enter Product ID:\n\n";

        for (let product of filteredProducts) {
            message += `${product.id}- ${product.name} -> ${product.price} EGP\n`;
        }

        const id = Number(prompt(message));
        const product = products.find(item => item.id === id);

        if (!product || product.category !== category) {
            alert("Invalid Product");
            continue;
        }

        const quantity = Number(prompt(
            `(Buy ${product.name} -> ${product.price} EGP)

    Enter Quantity:`
        ));

        if (quantity <= 0 || isNaN(quantity)) {
            alert("Invalid Quantity");
            continue;
        }

        if (quantity > product.stock) {
            alert("Sorry, Not enough stock.");
            continue;
        }

        product.stock -= quantity;

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            total: product.price * quantity
        });

        alert("Item Added Successfully!");
        continueShopping = confirm("Do you want to buy another item?");
    }
}

function calculateSubtotal(cart) {

    let subtotal = 0;

    for (let item of cart) {
        subtotal += item.total;
    }

    return subtotal;
}



function calculateDiscount(subtotal) {

    if (subtotal >= 500) {
        return subtotal * 0.20;
    }

    if (subtotal >= 300) {
        return subtotal * 0.15;
    }

    if (subtotal >= 100) {
        return subtotal * 0.10;
    }

    return 0;
}



function applyPromo(code) {

    code = code.toUpperCase();

    if (code === "SAVE10") {
        return 10;
    }

    if (code === "SAVE20") {
        return 20;
    }

    return 0;
}



function calculateTax(amount) {

    return amount * 0.14;
}


function generateReceipt() {
    const subtotal = calculateSubtotal(cart);
    const discount = calculateDiscount(subtotal);
    const promoCode = prompt("Enter Promo Code (Leave empty if none)");
    const promoDiscount = applyPromo(promoCode || "");
    const amountAfterDiscount = subtotal - discount - promoDiscount;
    const tax = calculateTax(amountAfterDiscount);
    const finalTotal = amountAfterDiscount + tax;

    console.log("===============================");
    console.log("       CubMart Receipt");
    console.log("===============================");

    for (let item of cart) {
        console.log(
            `${item.name}
            Price : ${item.price} EGP
            Quantity : ${item.quantity}
            Total : ${item.total} EGP
            -----------------------------`
        );
    }

    console.log("Subtotal       :", subtotal.toFixed(2), "EGP");
    console.log("Discount       :", discount.toFixed(2), "EGP");
    console.log("Promo Discount :", promoDiscount.toFixed(2), "EGP");
    console.log("Tax (14%)      :", tax.toFixed(2), "EGP");
    console.log("-----------------------------");
    console.log("Final Total    :", finalTotal.toFixed(2), "EGP");
    console.log("===============================");

    return confirm("Would you like to place another order?");
}

let restartProgram = true;

do {
    startFastShopping();
    restartProgram = generateReceipt();

    if (restartProgram) {
        alert("Restarting the program for a new order.");
    } else {
        alert("Thank you for shopping at CubMart!");
    }
} while (restartProgram);