// ==========================================================
// STRIDEX LANDING PAGE
// Front-End Technical Assessment
// ==========================================================


// ==========================================================
// PRODUCT DATA
// ==========================================================

const products = [
    {
        name: "Velocity X",
        category: "Running",
        price: "$179",
        image: "assets/images/hero-shoe1.jpg"
    },
    {
        name: "Urban Flow",
        category: "Lifestyle",
        price: "$159",
        image: "assets/images/hero-shoe2.jpg"
    },
    {
        name: "Aero Elite",
        category: "Training",
        price: "$189",
        image: "assets/images/hero-shoe3.jpg"
    },
    {
        name: "Motion Pro",
        category: "Running",
        price: "$169",
        image: "assets/images/hero-shoe4.jpg"
    },
    {
        name: "Street Flex",
        category: "Casual",
        price: "$149",
        image: "assets/images/hero-shoe5.jpg"
    },
    {
        name: "Stride Max",
        category: "Performance",
        price: "$199",
        image: "assets/images/hero-shoe6.jpg"
    }
];


// ==========================================================
// RENDER PRODUCT CARDS
// ==========================================================

const productGrid = document.getElementById("product-grid");

if (productGrid) {

    products.forEach((product, index) => {

        const productCard = document.createElement("article");

        productCard.className = "product-card";

        productCard.innerHTML = `
            
            <a
                href="product.html?product=${index}"
                class="product-link"
                aria-label="View ${product.name}"
            >

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name} ${product.category} shoe"
                        loading="lazy"
                    >

                </div>

                <div class="product-info">

                    <p class="category">
                        ${product.category}
                    </p>

                    <h3>
                        ${product.name}
                    </h3>

                    <p class="price">
                        ${product.price}
                    </p>

                </div>

            </a>
        `;

        productGrid.appendChild(productCard);

    });

}


// ==========================================================
// CUSTOMER REVIEWS
// ==========================================================

const reviews = [
    {
        text: "StrideX exceeded my expectations. The comfort and quality are outstanding, and the shoes feel great all day.",
        name: "Ayesha Khan",
        role: "Verified Customer"
    },

    {
        text: "The design is clean and modern. I wear them to work and on weekends. Definitely worth it.",
        name: "Ali Raza",
        role: "Fitness Enthusiast"
    },

    {
        text: "Lightweight, comfortable, and stylish. I've already recommended StrideX to my friends.",
        name: "Sarah Ahmed",
        role: "Runner"
    }
];


let currentReview = 0;

const reviewText = document.getElementById("review-text");
const reviewName = document.getElementById("review-name");
const reviewRole = document.getElementById("review-role");

const previousButton = document.getElementById("prev-review");
const nextButton = document.getElementById("next-review");


// ==========================================================
// DISPLAY REVIEW
// ==========================================================

function displayReview(index) {

    if (!reviewText || !reviewName || !reviewRole) {
        return;
    }

    reviewText.classList.add("review-changing");

    setTimeout(() => {

        reviewText.textContent = reviews[index].text;
        reviewName.textContent = reviews[index].name;
        reviewRole.textContent = reviews[index].role;

        reviewText.classList.remove("review-changing");

    }, 180);
}


// ==========================================================
// REVIEW CONTROLS
// ==========================================================

if (
    reviewText &&
    reviewName &&
    reviewRole &&
    previousButton &&
    nextButton
) {

    displayReview(currentReview);


    nextButton.addEventListener("click", () => {

        currentReview =
            (currentReview + 1) % reviews.length;

        displayReview(currentReview);

    });


    previousButton.addEventListener("click", () => {

        currentReview =
            (currentReview - 1 + reviews.length)
            % reviews.length;

        displayReview(currentReview);

    });

}

// ==========================================================
// NEWSLETTER
// ==========================================================

const newsletterForm =
    document.getElementById("newsletter-form");

const emailInput =
    document.getElementById("email");

const newsletterMessage =
    document.getElementById("newsletter-message");


if (
    newsletterForm &&
    emailInput &&
    newsletterMessage
) {

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        const email = emailInput.value.trim();


        // Empty email

        if (email === "") {

            newsletterMessage.textContent =
                "Please enter your email address.";

            return;
        }


        // Invalid email

        if (!emailInput.checkValidity()) {

            newsletterMessage.textContent =
                "Please enter a valid email address.";

            return;
        }


        // Successful subscription

        newsletterMessage.textContent =
            "Thank you for subscribing to StrideX!";

        newsletterForm.reset();

    });


    // Clear message when user starts typing again

    emailInput.addEventListener("input", () => {

        newsletterMessage.textContent = "";

    });

}

// ==========================================================
// MOBILE MENU
// ==========================================================

const menuToggle =
    document.getElementById("menu-toggle");

const navLinks =
    document.getElementById("nav-links");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });


    // Close menu after selecting a navigation link

    const navigationLinks =
        navLinks.querySelectorAll("a");


    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}


// ==========================================================
// ACTIVE NAVIGATION
// ==========================================================

const sections =
    document.querySelectorAll("section[id]");

const navigationItems =
    document.querySelectorAll(".nav-links a");


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionBottom =
            sectionTop + section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationItems.forEach(link => {

        link.classList.remove("active");

        const target =
            link.getAttribute("href");


        if (target === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


updateActiveNavigation();


// ==========================================================
// BACK TO TOP
// ==========================================================

const backToTop =
    document.getElementById("back-to-top");


if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==========================================================
// HEADER SCROLL EFFECT
// ==========================================================

const header =
    document.querySelector(".header");


if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

}

// ==========================================================
// CART COUNT
// ==========================================================

function updateCartCount() {

    const cartCount =
        document.getElementById("cart-count");


    if (!cartCount) {
        return;
    }


    const cart =
        JSON.parse(
            localStorage.getItem("stridexCart")
        ) || [];


    const totalQuantity =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent =
        totalQuantity;

}


updateCartCount();
