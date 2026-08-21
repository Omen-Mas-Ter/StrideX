// ==========================================================
// STRIDEX CART
// ==========================================================


// ==========================================================
// GET CART
// ==========================================================

let cart =
    JSON.parse(localStorage.getItem("stridexCart")) || [];


// ==========================================================
// ELEMENTS
// ==========================================================

const cartItems =
    document.getElementById("cart-items");

const cartSubtotal =
    document.getElementById("cart-subtotal");

const cartTotal =
    document.getElementById("cart-total");


// ==========================================================
// DISPLAY CART
// ==========================================================

function displayCart() {

    if (!cartItems) {
        return;
    }


    cartItems.innerHTML = "";


    // Empty cart

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h2>
                    Your cart is empty
                </h2>

                <p>
                    Find something you love
                    from the StrideX collection.
                </p>

                <a
                    href="index.html#collection"
                    class="shop-button"
                >
                    Explore Collection
                </a>

            </div>

        `;

        updateTotal();

        return;
    }


    // Display products

    cart.forEach((item, index) => {

        const itemPrice =
            parseFloat(
                item.price.replace("$", "")
            );


        const itemTotal =
            itemPrice * item.quantity;


        const cartItem =
            document.createElement("article");


        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >


            <div class="cart-item-info">

                <p class="category">
                    ${item.category}
                </p>

                <h3>
                    ${item.name}
                </h3>

                <p>
                    Size: ${item.size}
                </p>

                <strong>
                    ${item.price}
                </strong>

            </div>


            <div class="cart-item-actions">

                <div class="quantity-control">

                    <button
                        type="button"
                        class="decrease-item"
                        data-index="${index}"
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        type="button"
                        class="increase-item"
                        data-index="${index}"
                    >
                        +
                    </button>

                </div>


                <strong>
                    $${itemTotal.toFixed(2)}
                </strong>


                <button
                    type="button"
                    class="remove-item"
                    data-index="${index}"
                >
                    Remove
                </button>

            </div>

        `;


        cartItems.appendChild(cartItem);

    });


    addCartEvents();

    updateTotal();

}


// ==========================================================
// UPDATE TOTAL
// ==========================================================

function updateTotal() {

    let subtotal = 0;

    cart.forEach(item => {

        const price =
            parseFloat(
                item.price.replace("$", "")
            );

        subtotal +=
            price * item.quantity;

    });


    // Free shipping over $100

    const shipping =
        subtotal >= 100 || subtotal === 0
            ? 0
            : 10;


    const total =
        subtotal + shipping;


    if (cartSubtotal) {

        cartSubtotal.textContent =
            `$${subtotal.toFixed(2)}`;

    }


    const cartShipping =
        document.getElementById("cart-shipping");


    if (cartShipping) {

        cartShipping.textContent =
            shipping === 0
                ? "Free"
                : `$${shipping.toFixed(2)}`;

    }


    if (cartTotal) {

        cartTotal.textContent =
            `$${total.toFixed(2)}`;

    }

}


// ==========================================================
// CART BUTTON EVENTS
// ==========================================================

function addCartEvents() {


    // Increase quantity

    document
        .querySelectorAll(".increase-item")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);


                if (cart[index].quantity < 10) {

                    cart[index].quantity++;

                    saveCart();

                }

            });

        });


    // Decrease quantity

    document
        .querySelectorAll(".decrease-item")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);


                if (cart[index].quantity > 1) {

                    cart[index].quantity--;

                    saveCart();

                }

            });

        });


    // Remove product

    document
        .querySelectorAll(".remove-item")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);


                cart.splice(index, 1);

                saveCart();

            });

        });

}


// ==========================================================
// SAVE CART
// ==========================================================

function saveCart() {

    localStorage.setItem(
        "stridexCart",
        JSON.stringify(cart)
    );


    displayCart();

}


// ==========================================================
// INITIALIZE
// ==========================================================

displayCart();