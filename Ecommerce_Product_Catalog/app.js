const app = document.getElementById("app");


function formatPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

}


function renderHome() {

    app.innerHTML = `

        <section class="hero">

            <div class="container hero-content">

                <div class="hero-text">

                    <span class="hero-label">
                        SIMPLE • SMART • MODERN
                    </span>

                    <h1>
                        Find products you'll love.
                    </h1>

                    <p>
                        Explore our collection of electronics,
                        fashion and home products.
                    </p>

                    <a href="#products"
                       class="btn primary-btn"
                       data-route="products">
                        Explore Products
                    </a>

                </div>

                <div class="hero-card">

                    <div class="hero-card-icon">
                        🛍️
                    </div>

                    <h2>
                        Shop Easily
                    </h2>

                    <p>
                        Browse products and add your
                        favorites to the cart.
                    </p>

                </div>

            </div>

        </section>


        <section class="features">

            <div class="container feature-grid">

                <div class="feature">
                    <span>🚚</span>
                    <h3>Fast Delivery</h3>
                    <p>Quick and convenient delivery.</p>
                </div>

                <div class="feature">
                    <span>🔒</span>
                    <h3>Secure Shopping</h3>
                    <p>Simple and secure shopping experience.</p>
                </div>

                <div class="feature">
                    <span>⭐</span>
                    <h3>Quality Products</h3>
                    <p>Carefully selected products.</p>
                </div>

            </div>

        </section>


        <section class="featured-section">

            <div class="container">

                <div class="section-heading">

                    <div>
                        <span class="section-label">
                            OUR PICKS
                        </span>

                        <h2>
                            Featured Products
                        </h2>
                    </div>

                    <a href="#products"
                       data-route="products"
                       class="text-link">
                        View All →
                    </a>

                </div>

                <div class="product-grid">

                    ${products.slice(0, 4).map(createProductCard).join("")}

                </div>

            </div>

        </section>
    `;
}


function createProductCard(product) {

    return `

        <article class="product-card">

            <div class="product-image">

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <span class="category">
                    ${product.category}
                </span>

            </div>

            <div class="product-info">

                <h3>
                    ${product.name}
                </h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-bottom">

                    <strong>
                        ${formatPrice(product.price)}
                    </strong>

                    <div class="product-actions">

                        <a href="#product-${product.id}"
                           class="details-link">
                            View
                        </a>

                        <button class="btn small-btn"
                                onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>

        </article>
    `;
}


function renderProducts() {

    const categories = [
        "All",
        ...new Set(products.map(product => product.category))
    ];

    app.innerHTML = `

        <section class="page-section">

            <div class="container">

                <div class="page-heading">

                    <span class="section-label">
                        SHOP
                    </span>

                    <h1>
                        Product Catalog
                    </h1>

                    <p>
                        Browse our collection and find
                        something you like.
                    </p>

                </div>


                <div class="shop-controls">

                    <div class="search-box">

                        <label for="productSearch">
                            Search Products
                        </label>

                        <input
                            type="search"
                            id="productSearch"
                            placeholder="Search products..."
                            autocomplete="off"
                        >

                    </div>


                    <div class="filter-box">

                        <label for="categoryFilter">
                            Category
                        </label>

                        <select id="categoryFilter">

                            ${categories.map(category => `
                                <option value="${category}">
                                    ${category}
                                </option>
                            `).join("")}

                        </select>

                    </div>

                </div>


                <div id="productList"
                     class="product-grid">

                    ${products.map(createProductCard).join("")}

                </div>

            </div>

        </section>
    `;


    const searchInput =
        document.getElementById("productSearch");

    const categoryFilter =
        document.getElementById("categoryFilter");


    function filterProducts() {

        const searchValue =
            searchInput.value.toLowerCase().trim();

        const selectedCategory =
            categoryFilter.value;


        const filteredProducts = products.filter(product => {

            const matchesSearch =
                product.name.toLowerCase().includes(searchValue);

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;

        });


        const productList =
            document.getElementById("productList");


        if (filteredProducts.length === 0) {

            productList.innerHTML = `

                <div class="empty-state">

                    <h2>
                        No products found
                    </h2>

                    <p>
                        Try another search or category.
                    </p>

                </div>
            `;

            return;
        }


        productList.innerHTML =
            filteredProducts.map(createProductCard).join("");
    }


    searchInput.addEventListener(
        "input",
        filterProducts
    );

    categoryFilter.addEventListener(
        "change",
        filterProducts
    );
}


function renderProductDetails(productId) {

    const product =
        products.find(item => item.id === productId);


    if (!product) {

        renderNotFound();
        return;

    }


    app.innerHTML = `

        <section class="page-section">

            <div class="container">

                <a href="#products"
                   class="back-link"
                   data-route="products">
                    ← Back to Products
                </a>


                <div class="product-details">

                    <div class="details-image">

                        <img src="${product.image}"
                             alt="${product.name}">

                    </div>


                    <div class="details-content">

                        <span class="category">
                            ${product.category}
                        </span>

                        <h1>
                            ${product.name}
                        </h1>

                        <p class="details-price">
                            ${formatPrice(product.price)}
                        </p>

                        <p class="details-description">
                            ${product.description}
                        </p>

                        <button class="btn primary-btn"
                                onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>

        </section>
    `;
}


function renderCart() {

    if (cart.length === 0) {

        app.innerHTML = `

            <section class="page-section">

                <div class="container">

                    <div class="empty-state">

                        <div class="empty-icon">
                            🛒
                        </div>

                        <h1>
                            Your cart is empty
                        </h1>

                        <p>
                            Add some products to your cart
                            to get started.
                        </p>

                        <a href="#products"
                           class="btn primary-btn"
                           data-route="products">
                            Browse Products
                        </a>

                    </div>

                </div>

            </section>
        `;

        return;
    }


    app.innerHTML = `

        <section class="page-section">

            <div class="container">

                <div class="page-heading">

                    <span class="section-label">
                        YOUR CART
                    </span>

                    <h1>
                        Shopping Cart
                    </h1>

                </div>


                <div class="cart-layout">

                    <div class="cart-items">

                        ${cart.map(item => `

                            <article class="cart-item">

                                <img src="${item.image}"
                                     alt="${item.name}">

                                <div class="cart-item-info">

                                    <h3>
                                        ${item.name}
                                    </h3>

                                    <p>
                                        ${formatPrice(item.price)}
                                    </p>

                                    <div class="quantity-controls">

                                        <button
                                            onclick="decreaseQuantity(${item.id})">
                                            −
                                        </button>

                                        <span>
                                            ${item.quantity}
                                        </span>

                                        <button
                                            onclick="increaseQuantity(${item.id})">
                                            +
                                        </button>

                                    </div>

                                </div>


                                <div class="cart-item-right">

                                    <strong>
                                        ${formatPrice(item.price * item.quantity)}
                                    </strong>

                                    <button
                                        class="remove-btn"
                                        onclick="removeFromCart(${item.id})">
                                        Remove
                                    </button>

                                </div>

                            </article>

                        `).join("")}

                    </div>


                    <aside class="cart-summary">

                        <h2>
                            Order Summary
                        </h2>

                        <div class="summary-row">

                            <span>
                                Items
                            </span>

                            <span>
                                ${cart.reduce(
                                    (total, item) =>
                                    total + item.quantity,
                                    0
                                )}
                            </span>

                        </div>


                        <div class="summary-row">

                            <span>
                                Subtotal
                            </span>

                            <strong>
                                ${formatPrice(getCartTotal())}
                            </strong>

                        </div>


                        <div class="summary-row">

                            <span>
                                Delivery
                            </span>

                            <span>
                                Free
                            </span>

                        </div>


                        <hr>


                        <div class="summary-total">

                            <span>
                                Total
                            </span>

                            <strong>
                                ${formatPrice(getCartTotal())}
                            </strong>

                        </div>


                        <button class="btn primary-btn checkout-btn"
                                onclick="checkoutMessage()">
                            Proceed to Checkout
                        </button>

                    </aside>

                </div>

            </div>

        </section>
    `;
}


function checkoutMessage() {

    alert(
        "Demo checkout completed. This project does not process real payments."
    );

}


function renderNotFound() {

    app.innerHTML = `

        <section class="page-section">

            <div class="container">

                <div class="empty-state">

                    <h1>
                        Page Not Found
                    </h1>

                    <p>
                        The page you are looking for does not exist.
                    </p>

                    <a href="#home"
                       class="btn primary-btn"
                       data-route="home">
                        Go Home
                    </a>

                </div>

            </div>

        </section>
    `;
}


function renderRoute() {

    const route =
        getCurrentRoute();


    if (route === "home") {

        renderHome();
        return;

    }


    if (route === "products") {

        renderProducts();
        return;

    }


    if (route === "cart") {

        renderCart();
        return;

    }


    if (route.startsWith("product-")) {

        const productId =
            Number(route.replace("product-", ""));

        renderProductDetails(productId);
        return;

    }


    renderNotFound();
}


const menuToggle =
    document.getElementById("menuToggle");

const mainNav =
    document.getElementById("mainNav");


menuToggle.addEventListener("click", () => {

    mainNav.classList.toggle("active");

});


mainNav.addEventListener("click", () => {

    mainNav.classList.remove("active");

});


window.addEventListener("DOMContentLoaded", () => {

    updateCartCount();
    renderRoute();

});