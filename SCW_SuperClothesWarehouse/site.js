
// -- Eglal Demian --

// ======================================
// GLOBAL VARIABLES
// ======================================

var adNumber = 1;

var cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

var favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || {};


// ======================================
// Trending
// ======================================
const trendingProducts = [

    {
        name: "Rainbow Ombre Hoodie",
        price: 39.99,
        rating: "★★★★★",
        sale: true,
        discount: "25% OFF"
    },

    {
        name: "Vintage Rock Graphic Dress",
        price: 44.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Rose Print Cold-Shoulder Top",
        price: 34.99,
        rating: "★★★★☆",
        sale: true,
        discount: "20% OFF"
    },

    {
        name: "Classic Cargo Denim Jeans",
        price: 54.99,
        rating: "★★★★★",
        sale: false
    }

];

// ======================================
// LONG MAXI DRESSES
// ======================================

const maxiDressProducts = [

    {
        name: "Bohemian Print Maxi Dress",
        price: 44.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Olive Tiered Maxi Dress",
        price: 49.99,
        rating: "★★★★★",
        sale: true,
        discount: "25% OFF"
    },

    {
        name: "Olive Lace Maxi Dress",
        price: 39.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Floral Evening Maxi Dress",
        price: 59.99,
        rating: "★★★★★",
        sale: true,
        discount: "30% OFF"
    },

    {
        name: "Tropical Breeze Maxi Dress",
        price: 42.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "Midnight Elegance Maxi Dress",
        price: 69.99,
        rating: "★★★★★",
        sale: true,
        discount: "40% OFF"
    },

    {
        name: "Button-Front Casual Maxi Dress",
        price: 37.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "Vintage Floral Maxi Dress",
        price: 54.99,
        rating: "★★★★★",
        sale: true,
        discount: "20% OFF"
    }

];

// ======================================
// Summer DRESSES
// ======================================

const summerDressProducts = [

    {
        name: "Sky Blue Ribbon Sundress",
        price: 38.99,
        rating: "★★★★★",
        sale: true,
        discount: "20% OFF"
    },

    {
        name: "Spring Blossom Midi Dress",
        price: 42.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Coastal Charm Strapless Dress",
        price: 36.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "Red Floral Vacation Dress",
        price: 39.99,
        rating: "★★★★★",
        sale: true,
        discount: "25% OFF"
    },

    {
        name: "Seaside Breeze Maxi Dress",
        price: 44.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Sunflower Summer Dress",
        price: 34.99,
        rating: "★★★★☆",
        sale: true,
        discount: "15% OFF"
    },

    {
        name: "Ocean Mist Ruffle Collection",
        price: 62.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Sunset Beach Slip Collection",
        price: 64.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "City Stroll Summer Collection",
        price: 68.99,
        rating: "★★★★★",
        sale: true,
        discount: "30% OFF"
    }

];

// ======================================
// Jackets
// ======================================
const jacketProducts = [

    {
        name: "Classic Olive Quilted Jacket",
        price: 49.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Urban Black Moto Jacket",
        price: 64.99,
        rating: "★★★★★",
        sale: true,
        discount: "25% OFF"
    },

    {
        name: "Arctic Hooded Puffer Coat",
        price: 89.99,
        rating: "★★★★★",
        sale: true,
        discount: "35% OFF"
    },

    {
        name: "Everyday Black Zip Jacket",
        price: 54.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "Blue Floral Casual Jacket",
        price: 44.99,
        rating: "★★★★★",
        sale: true,
        discount: "20% OFF"
    },

    {
        name: "Spring Blossom Lightweight Jacket",
        price: 47.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "Monochrome Floral Bomber Jacket",
        price: 59.99,
        rating: "★★★★★",
        sale: true,
        discount: "30% OFF"
    }

];

// ======================================
// Jeans
// ======================================
const jeansProducts = [

    {
        name: "Lace-Up Flare Denim Jeans",
        price: 49.99,
        rating: "★★★★★",
        sale: true,
        discount: "25% OFF"
    },

    {
        name: "Sunflower Embroidered Jeans",
        price: 44.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Classic Wide-Leg Denim Jeans",
        price: 39.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "Floral Embroidered Wide-Leg Jeans",
        price: 52.99,
        rating: "★★★★★",
        sale: true,
        discount: "30% OFF"
    },

    {
        name: "Vintage Floral Palazzo Jeans",
        price: 54.99,
        rating: "★★★★★",
        sale: true,
        discount: "20% OFF"
    }

];

// ======================================
// Tops
// ======================================
const topsProducts = [

    {
        name: "Blush Floral Ruffle Blouse",
        price: 38.99,
        rating: "★★★★★",
        sale: true,
        discount: "20% OFF"
    },

    {
        name: "Daisy Garden Tank Top",
        price: 24.99,
        rating: "★★★★☆",
        sale: false
    },

    {
        name: "Tropical Bloom Button Shirt",
        price: 34.99,
        rating: "★★★★★",
        sale: true,
        discount: "25% OFF"
    },

    {
        name: "Boho Embroidered Lace Top",
        price: 42.99,
        rating: "★★★★★",
        sale: false
    },

    {
        name: "Rose Garden Wrap Blouse",
        price: 36.99,
        rating: "★★★★★",
        sale: true,
        discount: "15% OFF"
    }

];

// ======================================
// POPUP ADS
// ======================================

function popupAd770() {

    let adHTML = "";

    if (adNumber === 1) {

        adHTML = `
        <div style="
            background:linear-gradient(135deg,#fff5f7,#ffe3ea);
            border-radius:20px;
            padding:28px;
            max-width:500px;
            text-align:center;
            box-shadow:0 15px 35px rgba(0,0,0,.2);
        ">
            <span style="
                background:#e63946;
                color:white;
                padding:8px 15px;
                border-radius:20px;
                font-size:14px;
                font-weight:bold;
            ">
                LIMITED OFFER
            </span>

            <h2 style="
                color:#b03060;
                margin:15px 0;
                font-size:clamp(26px,4vw,30px);
                line-height:1.1;
            ">
                Rose Garden Wrap Blouse
            </h2>

            <p style="
                font-size:20px;
                color:#555;
                margin:15px 0;
            ">
                Elegant floral styling for everyday fashion.
            </p>

            <div style="
                font-size:40px;
                font-weight:bold;
                color:#e63946;
                margin:20px 0;
            ">
                15% OFF
            </div>

            <p style="font-size:18px;">
                Exclusive online savings while supplies last.
            </p>
        </div>
        `;

    } else if (adNumber === 2) {

        adHTML = `
        <div style="
            background:linear-gradient(135deg,#f4efff,#e7dcff);
            border-radius:20px;
            padding:28px;
            max-width:500px;
            text-align:center;
            box-shadow:0 15px 35px rgba(0,0,0,.2);
        ">
            <span style="
                background:#6a0dad;
                color:white;
                padding:8px 15px;
                border-radius:20px;
                font-size:14px;
                font-weight:bold;
            ">
                BEST SELLER
            </span>

            <h2 style="
                color:#4a148c;
                margin:15px 0;
                font-size:clamp(26px,4vw,30px);
                line-height:1.1;
            ">
                Midnight Elegance Maxi Dress
            </h2>

            <p style="
                font-size:20px;
                color:#555;
                margin:15px 0;
            ">
                Sophisticated style for special occasions.
            </p>

            <div style="
                font-size:40px;
                font-weight:bold;
                color:#6a0dad;
                margin:20px 0;
            ">
                40% OFF
            </div>

            <p style="font-size:18px;">
                One of our biggest fashion deals this season.
            </p>
        </div>
        `;

    } else {

        adHTML = `
        <div style="
            background:linear-gradient(135deg,#ebfcfd,#d9f3f5);
            border-radius:20px;
            padding:28px;
            max-width:500px;
            text-align:center;
            box-shadow:0 15px 35px rgba(0,0,0,.2);
        ">
            <span style="
                background:#0a7c86;
                color:white;
                padding:8px 15px;
                border-radius:20px;
                font-size:14px;
                font-weight:bold;
            ">
                WINTER CLEARANCE
            </span>

            <h2 style="
                color:#005b7f;
                margin:15px 0;
                font-size:clamp(26px,4vw,30px);
                line-height:1.1;
            ">
                Arctic Hooded Puffer Coat
            </h2>

            <p style="
                font-size:20px;
                color:#555;
                margin:15px 0;
            ">
                Stay warm while looking stylish.
            </p>

            <div style="
                font-size:40px;
                font-weight:bold;
                color:#005b7f;
                margin:20px 0;
            ">
                35% OFF
            </div>

            <p style="font-size:18px;">
                Limited stock remaining.
            </p>
        </div>
        `;
    }

    document.getElementById("adContent").innerHTML =
        `
        <button class="close-btn"
                onclick="closeAd770()">
            ×
        </button>
        ${adHTML}
        `;

    document.getElementById("adOverlay").style.display =
        "flex";

    adNumber++;

    if (adNumber > 3) {
        adNumber = 1;
    }
}

function closeAd770() {
    document.getElementById("adOverlay").style.display =
        "none";
}

// ======================================
// FORM VALIDATION
// ======================================

function checkForm502() {

    document.getElementById("main742").innerHTML =
        `
    <div class="thank-you-box">

        <h2>✓ Thank You!</h2>

        <p>
            Your message has been received.
            We will contact you shortly.
        </p>

        <br>

        <a href="index.html"
            class="hero-button return-home-btn">
            Return Home
        </a>

    </div>
    `;

    return false;
}

// ======================================
// SEARCH PRODUCTS
// ======================================

function searchProducts() {

    let searchTerm =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();

    // Trending
    if (
        searchTerm.includes("trending") ||
        searchTerm.includes("trend") ||
        searchTerm.includes("featured") ||
        searchTerm.includes("popular")
    ) {
        window.location.href = "products.html#trending";
    }

    // Dresses
    else if (
        searchTerm.includes("dress") ||
        searchTerm.includes("maxi") ||
        searchTerm.includes("summer")
    ) {
        window.location.href = "products.html#dresses";
    }

    // Jackets
    else if (
        searchTerm.includes("jacket") ||
        searchTerm.includes("coat")
    ) {
        window.location.href = "products.html#jackets";
    }

    // Jeans
    else if (
        searchTerm.includes("jeans") ||
        searchTerm.includes("jean") ||
        searchTerm.includes("denim")
    ) {
        window.location.href = "products.html#jeans";
    }

    // Tops
    else if (
        searchTerm.includes("top") ||
        searchTerm.includes("tops") ||
        searchTerm.includes("shirt") ||
        searchTerm.includes("blouse") ||
        searchTerm.includes("hoodie")
    ) {
        window.location.href = "products.html#tops";
    }

    else {
        showNotification(
            "❌ No matching products found"
        );
    }
}

// ======================================
// SHOPPING CART UPDATE
// ======================================

function addProductToCart(productName, price) {

    let existingItem =
        cart.find(function (item) {
            return item.name === productName;
        });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showNotification(
        "Item added to cart!"
    );
}

function updateCartCount() {
    let cartCounter =
        document.getElementById("cartCount");

    if (cartCounter) {
        cartCounter.innerHTML =
            cart.length;
    }
}

// ======================================
// PAGE LOAD
// ======================================

window.onload = function () {
    console.log("Site Loaded");

    updateCartCount();
};

document.addEventListener("DOMContentLoaded", function () {
    const overlay =
        document.getElementById("adOverlay");

    if (overlay) {
        overlay.addEventListener("click", function (e) {
            if (e.target === this) {
                closeAd770();
            }
        });
    }
});

// ======================================
// PRODUCT SLIDERS
// ======================================

function initSlider(sliderId) {
    let slider =
        document.getElementById(sliderId);

    if (!slider) {
        return;
    }

    let images =
        slider.querySelectorAll(".slider-image");

    let current = 0;

    images[current].classList.add("active");

    if (sliderId === "maxiDressSlider") {
        updateMaxiDressInfo(current);
    }
    else if (sliderId === "trendingSlider") {
        updateCategoryInfo(
            trendingProducts,
            current,
            "trendingName",
            "trendingRating",
            "trendingPrice",
            "trendingSaleBadge"
        );
    }
    else if (sliderId === "summerDressSlider") {
        updateCategoryInfo(
            summerDressProducts,
            current,
            "summerName",
            "summerRating",
            "summerPrice",
            "summerSaleBadge"
        );
    }

    else if (sliderId === "jacketSlider") {
        updateCategoryInfo(
            jacketProducts,
            current,
            "jacketName",
            "jacketRating",
            "jacketPrice",
            "jacketSaleBadge"
        );
    }
    else if (sliderId === "jeansSlider") {
        updateCategoryInfo(
            jeansProducts,
            current,
            "jeansName",
            "jeansRating",
            "jeansPrice",
            "jeansSaleBadge"
        );
    }
    else if (sliderId === "topsSlider") {
        updateCategoryInfo(
            topsProducts,
            current,
            "topsName",
            "topsRating",
            "topsPrice",
            "topsSaleBadge"
        );
    }

    let nextButton =
        slider.querySelector(".next-btn");

    let prevButton =
        slider.querySelector(".prev-btn");

    nextButton.addEventListener("click", function () {
        images[current].classList.remove("active");

        current++;

        if (current >= images.length) {
            current = 0;
        }

        images[current].classList.add("active");

        if (sliderId === "maxiDressSlider") {
            updateMaxiDressInfo(current);
        }
        else if (sliderId === "trendingSlider") {
            updateCategoryInfo(
                trendingProducts,
                current,
                "trendingName",
                "trendingRating",
                "trendingPrice",
                "trendingSaleBadge"
            );
        }
        else if (sliderId === "summerDressSlider") {
            updateCategoryInfo(
                summerDressProducts,
                current,
                "summerName",
                "summerRating",
                "summerPrice",
                "summerSaleBadge"
            );
        }

        else if (sliderId === "jacketSlider") {
            updateCategoryInfo(
                jacketProducts,
                current,
                "jacketName",
                "jacketRating",
                "jacketPrice",
                "jacketSaleBadge"
            );
        }

        else if (sliderId === "jeansSlider") {
            updateCategoryInfo(
                jeansProducts,
                current,
                "jeansName",
                "jeansRating",
                "jeansPrice",
                "jeansSaleBadge"
            );
        }

        else if (sliderId === "topsSlider") {
            updateCategoryInfo(
                topsProducts,
                current,
                "topsName",
                "topsRating",
                "topsPrice",
                "topsSaleBadge"
            );
        }
    });

    prevButton.addEventListener("click", function () {
        images[current].classList.remove("active");

        current--;

        if (current < 0) {
            current = images.length - 1;
        }

        images[current].classList.add("active");

        if (sliderId === "maxiDressSlider") {
            updateMaxiDressInfo(current);
        }
        else if (sliderId === "trendingSlider") {
            updateCategoryInfo(
                trendingProducts,
                current,
                "trendingName",
                "trendingRating",
                "trendingPrice",
                "trendingSaleBadge"
            );
        }
        else if (sliderId === "summerDressSlider") {
            updateCategoryInfo(
                summerDressProducts,
                current,
                "summerName",
                "summerRating",
                "summerPrice",
                "summerSaleBadge"
            );
        }

        else if (sliderId === "jacketSlider") {
            updateCategoryInfo(
                jacketProducts,
                current,
                "jacketName",
                "jacketRating",
                "jacketPrice",
                "jacketSaleBadge"
            );
        }

        else if (sliderId === "jeansSlider") {
            updateCategoryInfo(
                jeansProducts,
                current,
                "jeansName",
                "jeansRating",
                "jeansPrice",
                "jeansSaleBadge"
            );
        }

        else if (sliderId === "topsSlider") {
            updateCategoryInfo(
                topsProducts,
                current,
                "topsName",
                "topsRating",
                "topsPrice",
                "topsSaleBadge"
            );
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {

    initializeFavoriteButtons();

    initSlider("trendingSlider");
    initSlider("maxiDressSlider");
    initSlider("summerDressSlider");
    initSlider("jacketSlider");
    initSlider("jeansSlider");
    initSlider("topsSlider");

    initializeCartButtons();

    generateDealsPage();

    loadCheckoutPage();

    let searchInputs =
        document.querySelectorAll("#searchInput");

    searchInputs.forEach(function (searchInput) {

        searchInput.addEventListener(
            "keypress",
            function (event) {

                if (event.key === "Enter") {

                    event.preventDefault();
                    searchProducts();

                }

            }
        );

    });

});

function updateCategoryInfo(
    products,
    index,
    nameId,
    ratingId,
    priceId,
    saleId
) {
    let product = products[index];

    document.getElementById(nameId).innerHTML =
        product.name;

    let category =
        document.getElementById(nameId)
            .closest(".product-category");

    let favoriteButton =
        category.querySelector(".favorite-btn");

    updateFavoriteButton(
        favoriteButton,
        product.name
    );

    document.getElementById(ratingId).innerHTML =
        product.rating;

    document.getElementById(priceId).innerHTML =
        "$" + product.price.toFixed(2);

    let badge =
        document.getElementById(saleId);

    if (product.sale) {
        badge.style.display = "block";
        badge.innerHTML =
            product.discount;
    }
    else {
        badge.style.display = "none";
    }
}

function updateMaxiDressInfo(index) {
    let product =
        maxiDressProducts[index];

    document.getElementById("maxiName")
        .innerHTML =
        product.name;

    let category =
        document.getElementById("maxiName")
            .closest(".product-category");

    let favoriteButton =
        category.querySelector(".favorite-btn");

    updateFavoriteButton(
        favoriteButton,
        product.name
    );

    document.getElementById("maxiPrice")
        .innerHTML =
        "$" + product.price.toFixed(2);

    document.getElementById("maxiRating")
        .innerHTML =
        product.rating;

    let badge =
        document.getElementById("maxiSaleBadge");

    if (product.sale) {
        badge.style.display = "block";
        badge.innerHTML =
            product.discount;
    }
    else {
        badge.style.display = "none";
    }
}

function initializeCartButtons() {
    let buttons =
        document.querySelectorAll(".add-cart-btn");

    buttons.forEach(function (button) {
        button.addEventListener(
            "click",
            function () {
                let card =
                    this.closest(
                        ".product-category"
                    );

                let productName =
                    card.querySelector(
                        ".product-description"
                    ).innerText;

                let productPrice =
                    card.querySelector(
                        ".product-price"
                    ).innerText;

                productPrice =
                    Number(
                        productPrice.replace("$", "")
                    );

                addProductToCart(
                    productName,
                    productPrice
                );
            }
        );
    });
}

function openCart() {
    renderCart();

    document.getElementById(
        "cartOverlay"
    ).style.display = "flex";
}

function closeCart() {
    document.getElementById(
        "cartOverlay"
    ).style.display = "none";
}

function renderCart() {

    let cartItems =
        document.getElementById(
            "cartItems"
        );

    let total = 0;
    let html = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
        <div class="empty-cart">
            <h3>Your Cart Is Empty</h3>
            <p>
                Continue shopping to discover
                our latest fashion collection.
            </p>
        </div>
    `;

        document.getElementById(
            "cartTotal"
        ).innerHTML =
            "Total: $0.00";

        let checkoutBtn =
            document.getElementById(
                "checkoutBtn"
            );

        checkoutBtn.innerHTML =
            "Continue Shopping";

        checkoutBtn.onclick =
            function () {
                window.location.href =
                    "products.html";
            };

        return;
    }

    cart.forEach(function (item, index) {

        let quantity =
            item.quantity || 1;

        let lineTotal =
            item.price * quantity;

        total += lineTotal;

        html += `
        <div class="cart-item">

            <div>

                <strong>
                    ${item.name}
                </strong>

                <br>

                Price:
                $${item.price.toFixed(2)}

                <br><br>

                <button
                    onclick="decreaseQuantity(${index})">
                    −
                </button>

                <strong>
                    ${quantity}
                </strong>

                <button
                    onclick="increaseQuantity(${index})">
                    +
                </button>

                <br><br>

                Line Total:
                $${lineTotal.toFixed(2)}

            </div>

            <button
                class="remove-btn"
                onclick="removeCartItem(${index})">

                Remove

            </button>

        </div>
        `;
    });

    let checkoutBtn =
        document.getElementById(
            "checkoutBtn"
        );

    checkoutBtn.innerHTML =
        "Checkout";

    checkoutBtn.onclick =
        checkout;

    cartItems.innerHTML = html;

    document.getElementById(
        "cartTotal"
    ).innerHTML =
        "Total: $" +
        total.toFixed(2);
}

function removeCartItem(index) {

    let removedItem =
        cart[index].name;

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    renderCart();

    showNotification(
        "🗑️ " +
        removedItem +
        " removed from cart"
    );
}

function increaseQuantity(index) {

    cart[index].quantity++;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();
}

function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    renderCart();
}

function checkout() {

    if (cart.length === 0) {

        showNotification(
            "🛒 Your shopping cart is empty"
        );

        return;
    }

    if (
        !window.location.pathname.includes("checkout.html")
    ) {
        window.location.href = "checkout.html";
    }
}

function loadCheckoutPage() {

    let summary =
        document.getElementById(
            "checkoutSummary"
        );

    if (!summary) {
        return;
    }

    let html = "";
    let total = 0;

    cart.forEach(function (item) {

        let quantity =
            item.quantity || 1;

        let lineTotal =
            item.price * quantity;

        total += lineTotal;

        html += `
            <div style="
                margin-bottom:20px;
                padding-bottom:20px;
                border-bottom:1px solid #ddd;
            ">

                <strong>
                    ${item.name}
                </strong>

                <br>

                Quantity:
                ${quantity}

                <br>

                Price:
                $${item.price.toFixed(2)}

                <br>

                Line Total:
                $${lineTotal.toFixed(2)}

            </div>
        `;
    });

    html += `
        <h2>
            Order Total:
            $${total.toFixed(2)}
        </h2>
    `;

    summary.innerHTML = html;
}

function placeOrder(event) {

    event.preventDefault();

    let total = 0;

    cart.forEach(function (item) {

        total +=
            item.price *
            (item.quantity || 1);

    });

    let orderSummary = "";

    cart.forEach(function (item) {

        let quantity =
            item.quantity || 1;

        orderSummary += `
            <p>
                • ${item.name} × ${quantity}
            </p>
        `;

    });

    document.getElementById(
        "main742"
    ).innerHTML = `
        <div class="thank-you-box">

            <h2>
                ✅ Thank You!
            </h2>

            <p>
                Your order has been placed successfully.
            </p>

            <br>

            <div class="order-summary-box">

                <h3>
                    Order Summary
                </h3>

                ${orderSummary}

            </div>

            <br>

            <h3>
                Order Total:
                $${total.toFixed(2)}
            </h3>

            <br>

            <p>
                Thank you for shopping at
                Super Clothes Warehouse. Your order is on its way.
            </p>

            <br>

            <a href="deals.html"
                class="deals-button">
                View Hot Deals
            </a>

        </div>
    `;

    cart = [];

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

}

function showNotification(message) {

    let notification =
        document.getElementById(
            "notification"
        );

    if (!notification) {
        return;
    }

    notification.innerHTML = message;

    notification.classList.add(
        "show"
    );

    setTimeout(function () {

        notification.classList.remove(
            "show"
        );

    }, 3000);

}

function calculateOriginalPrice(product) {
    let discount =
        parseInt(product.discount);

    return (
        product.price /
        (1 - discount / 100)
    );
}

function initializeFavoriteButtons() {

    let hearts =
        document.querySelectorAll(".favorite-btn");

    hearts.forEach(function (heart) {

        heart.addEventListener("click", function () {

            let category =
                this.closest(".product-category");

            let productName =
                category.querySelector(
                    ".product-description"
                ).innerText;

            favorites[productName] =
                !favorites[productName];

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );

            updateFavoriteButton(
                this,
                productName
            );
        });

        let category =
            heart.closest(".product-category");

        let productName =
            category.querySelector(
                ".product-description"
            ).innerText;

        updateFavoriteButton(
            heart,
            productName
        );
    });
}

function updateFavoriteButton(
    button,
    productName
) {

    if (favorites[productName]) {

        button.classList.add("active");
        button.innerHTML = "❤";

    } else {

        button.classList.remove("active");
        button.innerHTML = "♡";
    }
}

function generateDealsPage() {
    let dealsGrid =
        document.getElementById("dealsGrid");

    if (!dealsGrid) {
        return;
    }

    let allProducts = [
        ...trendingProducts,
        ...maxiDressProducts,
        ...summerDressProducts,
        ...jacketProducts,
        ...jeansProducts,
        ...topsProducts
    ];

    let saleProducts =
        allProducts.filter(
            product => product.sale === true
        );

    let imageMap = {

        "Rainbow Ombre Hoodie":
            "Images/trending1.jpg",

        "Rose Print Cold-Shoulder Top":
            "Images/trending3.jpg",

        "Olive Tiered Maxi Dress":
            "Images/longmaxidress2.jpg",

        "Floral Evening Maxi Dress":
            "Images/longmaxidress4.jpg",

        "Midnight Elegance Maxi Dress":
            "Images/longmaxidress6.jpg",

        "Vintage Floral Maxi Dress":
            "Images/longmaxidress8.jpg",

        "Sky Blue Ribbon Sundress":
            "Images/summerdress1.jpg",

        "Red Floral Vacation Dress":
            "Images/summerdress4.jpg",

        "Sunflower Summer Dress":
            "Images/summerdress6.jpg",

        "City Stroll Summer Collection":
            "Images/summerdress9.jpg",

        "Urban Black Moto Jacket":
            "Images/jacket2.jpg",

        "Arctic Hooded Puffer Coat":
            "Images/jacket3.jpg",

        "Blue Floral Casual Jacket":
            "Images/jacket5.jpg",

        "Monochrome Floral Bomber Jacket":
            "Images/jacket7.jpg",

        "Lace-Up Flare Denim Jeans":
            "Images/jeans1.jpg",

        "Floral Embroidered Wide-Leg Jeans":
            "Images/jeans4.jpg",

        "Vintage Floral Palazzo Jeans":
            "Images/jeans5.jpg",

        "Blush Floral Ruffle Blouse":
            "Images/womenstop1.jpg",

        "Tropical Bloom Button Shirt":
            "Images/womenstop3.jpg",

        "Rose Garden Wrap Blouse":
            "Images/womenstop5.jpg"
    };

    let html = "";

    saleProducts.forEach(function (product) {
        html += `
        <div class="deal-product-card">

            <div class="sale-badge">
                ${product.discount}
            </div>

            <img
                src="${imageMap[product.name]}"
                alt="${product.name}">

            <h3>
                ${product.name}
            </h3>

            <p class="deal-price">
                <span class="old-price">
                    $${calculateOriginalPrice(product).toFixed(2)}
                </span>

                <span class="sale-price">
                    $${product.price.toFixed(2)}
                </span>

            </p>

            <button
                onclick="addProductToCart(
                    '${product.name}',
                    ${product.price}
                )">

                Add To Cart

            </button>

        </div>
        `;
    });

    dealsGrid.innerHTML = html;
}

