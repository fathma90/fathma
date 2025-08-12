let total = 0;

function addToCart(productName, price) {
    alert(productName + " added to cart! Price: $" + price);
    total += price;
    console.log("Total: $" + total);
}

