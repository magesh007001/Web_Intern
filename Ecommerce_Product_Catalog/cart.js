let cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];


function saveCart() {
    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
}


function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) {
        return;
    }

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();

    alert(`${product.name} added to cart.`);
}


function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();
    updateCartCount();

    if (typeof renderCart === "function") {
        renderCart();
    }
}


function increaseQuantity(productId) {

    const item = cart.find(product => product.id === productId);

    if (item) {
        item.quantity++;
    }

    saveCart();
    updateCartCount();

    if (typeof renderCart === "function") {
        renderCart();
    }
}


function decreaseQuantity(productId) {

    const item = cart.find(product => product.id === productId);

    if (!item) {
        return;
    }

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        removeFromCart(productId);
        return;
    }

    saveCart();
    updateCartCount();

    if (typeof renderCart === "function") {
        renderCart();
    }
}


function getCartTotal() {

    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}


function updateCartCount() {

    const cartCount = document.getElementById("cartCount");

    if (!cartCount) {
        return;
    }

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;
}


document.addEventListener("DOMContentLoaded", updateCartCount);