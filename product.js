// ==========================================================
// STRIDEX PRODUCT PAGE
// ==========================================================


// ==========================================================
// PRODUCT DATA
// ==========================================================

const products = [

    {
        name: "Velocity X",
        category: "Running",
        price: "$179",
        image: "assets/images/hero-shoe1.jpg",
        description:
            "A lightweight performance sneaker designed for comfortable daily runs and active movement."
    },

    {
        name: "Urban Flow",
        category: "Lifestyle",
        price: "$159",
        image: "assets/images/hero-shoe2.jpg",
        description:
            "A clean everyday sneaker combining modern design, lightweight comfort and effortless style."
    },

    {
        name: "Aero Elite",
        category: "Training",
        price: "$189",
        image: "assets/images/hero-shoe3.jpg",
        description:
            "Built for demanding training sessions with a responsive feel and supportive construction."
    },

    {
        name: "Motion Pro",
        category: "Running",
        price: "$169",
        image: "assets/images/hero-shoe4.jpg",
        description:
            "A versatile running shoe designed to keep your stride comfortable from start to finish."
    },

    {
        name: "Street Flex",
        category: "Casual",
        price: "$149",
        image: "assets/images/hero-shoe5.jpg",
        description:
            "A relaxed everyday sneaker featuring a flexible design made for city life."
    },

    {
        name: "Stride Max",
        category: "Performance",
        price: "$199",
        image: "assets/images/hero-shoe6.jpg",
        description:
            "A performance-focused sneaker combining stability, comfort and a bold athletic design."
    }

];


// ==========================================================
// GET PRODUCT FROM URL
// ==========================================================

const urlParams = new URLSearchParams(window.location.search);

const productIndex = Number(urlParams.get("product")) || 0;


// ==========================================================
// SELECT PRODUCT
// ==========================================================

const product = products[productIndex];


// ==========================================================
// PRODUCT ELEMENTS
// ==========================================================

const productImage = document.getElementById("product-image");

const productName = document.getElementById("product-name");

const productCategory = document.getElementById("product-category");

const productPrice = document.getElementById("product-price");

const productDescription =
    document.getElementById("product-description");


// ==========================================================
// DISPLAY PRODUCT
// ==========================================================

if (product) {

    if (productImage) {

        productImage.src = product.image;

        productImage.alt =
            `${product.name} ${product.category} shoe`;

    }


    if (productName) {

        productName.textContent =
            product.name;

    }


    if (productCategory) {

        productCategory.textContent =
            product.category;
    }


    if (productPrice) {

        productPrice.textContent =
            product.price;

    }


    if (productDescription) {

        productDescription.textContent =
            product.description;

    }

}
// ==========================================================
// PRODUCT CONTROLS
// ==========================================================

const sizeSelect =
    document.getElementById("product-size");

const quantityDisplay =
    document.getElementById("quantity");

const decreaseButton =
    document.getElementById("decrease-quantity");

const increaseButton =
    document.getElementById("increase-quantity");

const addToCartButton =
    document.getElementById("add-to-cart");

const buyNowButton =
    document.getElementById("buy-now");

const productMessage =
    document.getElementById("product-message");


// ==========================================================
// QUANTITY
// ==========================================================

let quantity = 1;


function updateQuantity() {

    if (quantityDisplay) {

        quantityDisplay.textContent =
            quantity;

    }

}


if (increaseButton) {

    increaseButton.addEventListener("click", () => {

        if (quantity < 10) {

            quantity++;

            updateQuantity();

        }

    });

}


if (decreaseButton) {

    decreaseButton.addEventListener("click", () => {

        if (quantity > 1) {

            quantity--;

            updateQuantity();

        }

    });

}


// ==========================================================
// ADD TO CART
// ==========================================================

if (addToCartButton) {

    addToCartButton.addEventListener("click", () => {

        if (!product) {

            return;

        }


        // Check size

        if (!sizeSelect || sizeSelect.value === "") {

            if (productMessage) {

                productMessage.textContent =
                    "Please select a size before adding to cart.";

            }

            return;

        }


        // Get existing cart

        const cart =
            JSON.parse(
                localStorage.getItem("stridexCart")
            ) || [];


        // Product being added

        const cartItem = {

            name: product.name,

            category: product.category,

            price: product.price,

            image: product.image,

            size: sizeSelect.value,

            quantity: quantity

        };


        // Check if product + size already exists

        const existingItem =
            cart.find(item =>
                item.name === cartItem.name &&
                item.size === cartItem.size
            );


        if (existingItem) {

            existingItem.quantity += quantity;

        } else {

            cart.push(cartItem);

        }


        // Save cart

        localStorage.setItem(
            "stridexCart",
            JSON.stringify(cart)
        );


        // Confirmation

        if (productMessage) {

            productMessage.textContent =
                `${product.name} has been added to your cart.`;

        }

    });

}


// ==========================================================
// BUY NOW
// ==========================================================

if (buyNowButton) {

    buyNowButton.addEventListener("click", () => {

        if (!product) {

            return;

        }


        if (!sizeSelect || sizeSelect.value === "") {

            if (productMessage) {

                productMessage.textContent =
                    "Please select a size before continuing.";

            }

            return;

        }


        // Save product to cart

        const cart =
            JSON.parse(
                localStorage.getItem("stridexCart")
            ) || [];


        cart.push({

            name: product.name,

            category: product.category,

            price: product.price,

            image: product.image,

            size: sizeSelect.value,

            quantity: quantity

        });


        localStorage.setItem(
            "stridexCart",
            JSON.stringify(cart)
        );


        // Go to cart

        window.location.href =
            "cart.html";

    });

}