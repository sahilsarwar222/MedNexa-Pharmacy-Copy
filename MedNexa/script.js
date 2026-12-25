
// =====================================
// MedNexa Pharmacy - JavaScript
// =====================================

// 1. DOM ELEMENTS

const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const loginButton = document.getElementById("loginButton");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

const toast = document.getElementById("toast");

let cart = [];


// 2. TOAST NOTIFICATION

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// 3. MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
    });
});


// 4. STICKY NAVBAR EFFECT

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
});


// 5. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// 6. PRODUCT SEARCH

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

function searchProducts() {

    const searchValue = searchInput.value.trim().toLowerCase();

    const products = document.querySelectorAll(".product-card");

    let found = 0;

    products.forEach(product => {

        const productName = product.textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "";
            found++;
        } else {
            product.style.display = "none";
        }

    });

    if (found === 0) {
        showToast("No matching demo products found.");
    } else if (searchValue !== "") {
        showToast(found + " product(s) found.");
    }

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

searchButton.addEventListener("click", searchProducts);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchProducts();
    }
});


// 7. CATEGORY FILTERING

document.querySelectorAll(".category-card").forEach(category => {

    category.addEventListener("click", () => {

        const selectedCategory = category.dataset.category;

        const products = document.querySelectorAll(".product-card");

        let found = 0;

        products.forEach(product => {

            const productCategory = product.dataset.category;

            if (productCategory === selectedCategory) {
                product.style.display = "";
                found++;
            } else {
                product.style.display = "none";
            }

        });

        if (found === 0) {
            showToast("No products in this demo category yet.");
        }

    });

});


// 8. CART SYSTEM

function updateCart() {

    cartCount.textContent = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartTotal.textContent = "₹" + total;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty.</p>
        `;
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <small>₹${item.price} × ${item.quantity}</small>
            </div>

            <div>
                <strong>₹${item.price * item.quantity}</strong>
                <button class="remove-item" data-index="${index}"
                    aria-label="Remove ${item.name}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    `).join("");

    document.querySelectorAll(".remove-item").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart.splice(index, 1);

            updateCart();

            showToast("Product removed from cart.");

        });

    });

}


// ADD TO CART BUTTONS

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        showToast(name + " added to cart!");

        cartButton.animate([
            { transform: "scale(1)" },
            { transform: "scale(1.25)" },
            { transform: "scale(1)" }
        ], {
            duration: 350
        });

    });

});


// OPEN CART

function openCart() {
    cartDrawer.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
    cartDrawer.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);


// CART REQUEST

document.getElementById("cartRequest").addEventListener("click", () => {

    if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
    }

    closeCartDrawer();

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });

    showToast("Please complete the medicine request form.");

});


// 9. WISHLIST

document.querySelectorAll(".wishlist").forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("active");

        const icon = button.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

        showToast(
            button.classList.contains("active")
                ? "Added to wishlist!"
                : "Removed from wishlist."
        );

    });

});


// 10. LOGIN / REGISTER MODAL

function openLogin() {
    loginModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLoginModal() {
    loginModal.classList.remove("active");
    document.body.style.overflow = "";
}

loginButton.addEventListener("click", openLogin);
closeLogin.addEventListener("click", closeLoginModal);

loginModal.addEventListener("click", event => {

    if (event.target === loginModal) {
        closeLoginModal();
    }

});


// DEMO REGISTRATION

document.getElementById("registerForm").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    if (!name || !email || password.length < 6) {
        showToast("Please enter valid registration details.");
        return;
    }

    showToast("Demo registration successful, " + name + "!");

    event.target.reset();

    closeLoginModal();

});


// 11. MEDICINE ORDER REQUEST

document.getElementById("orderForm").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("orderName").value.trim();
    const phone = document.getElementById("orderPhone").value.trim();
    const medicine = document.getElementById("medicineName").value.trim();
    const quantity = document.getElementById("quantity").value;

    if (!/^[0-9]{10}$/.test(phone)) {
        showToast("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (!name || !medicine || Number(quantity) < 1) {
        showToast("Please complete all required fields.");
        return;
    }

    showToast("Your demo medicine request has been submitted!");

    event.target.reset();

});


// 12. CUSTOMER QUERY FORM

document.getElementById("queryForm").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("queryName").value.trim();
    const email = document.getElementById("queryEmail").value.trim();
    const message = document.getElementById("queryMessage").value.trim();

    if (!name || !email || !message) {
        showToast("Please fill in all query details.");
        return;
    }

    showToast("Your demo enquiry has been submitted!");

    event.target.reset();

});


// 13. CLOSE MODALS WITH ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeCartDrawer();
        closeLoginModal();
    }

});


// 14. INITIALIZE WEBSITE

updateCart();

console.log("MedNexa Pharmacy website loaded successfully!");
console.log("Welcome to MedNexa - Care Beyond Medicines.");
