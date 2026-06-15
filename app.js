// Hamburger menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        navLinks.classList.toggle("active");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove("active");
        }
    });

    // Close menu when clicking on a link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// Initialize EmailJS after library loads
window.addEventListener("load", () => {
    if (typeof emailjs !== "undefined") {
        emailjs.init("5lnctrZgJE03FTkX3");
        console.log("EmailJS initialized successfully");
    } else {
        console.error("EmailJS failed to load");
    }
});

// Contact form handling
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        // Check if EmailJS is available
        if (typeof emailjs === "undefined") {
            alert("Error: Email service is not available. Please try again later.");
            console.error("EmailJS is not defined");
            return;
        }

        const submitBtn = this.querySelector(".submit-btn");
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        // Send email
        emailjs.sendForm("service_kqznuae", "template_nv87rn8", this)
            .then(() => {
                alert("✅ Message sent successfully!");
                contactForm.reset();
            })
            .catch((error) => {
                console.error("EmailJS Error:", error);
                alert("❌ Failed to send message. Please try again.");
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    });
}


const closeMenu = document.querySelector(".close-menu");
if (closeMenu) {
    closeMenu.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
}


// =====================
// CART SYSTEM
// =====================

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const item = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        let cart =
            JSON.parse(
                localStorage.getItem("cart")
            ) || [];

        cart.push(item);

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        updateCartCount();

        alert(`${item.name} added to cart`);
    });

});

function updateCartCount() {

    const countElement =
        document.getElementById("cart-count");

    if (!countElement) return;

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    countElement.textContent = cart.length;
}

updateCartCount();

const cartItemsContainer =
    document.getElementById("cart-items");

if (cartItemsContainer) {

    renderCart();

}

function renderCart() {

    const container =
        document.getElementById("cart-items");

    const totalElement =
        document.getElementById("cart-total");

    if (!container) return;

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        container.innerHTML =
            "<h3>Your cart is empty.</h3>";

        totalElement.textContent = "$0";

        return;
    }

    cart.forEach((item,index) => {

        total += item.price;

        container.innerHTML += `

        <div class="menu-card">

            <h3>${item.name}</h3>

            <p>$${item.price}</p>

            <button
                class="remove-btn"
                data-index="${index}">
                Remove
            </button>

        </div>

        `;

    });

    totalElement.textContent =
        "$" + total.toFixed(2);

    document
        .querySelectorAll(".remove-btn")
        .forEach(button => {

            button.addEventListener("click", () => {

                removeItem(
                    button.dataset.index
                );

            });

        });
}

const clearBtn =
    document.getElementById(
        "clear-cart-btn"
    );

if (clearBtn) {

    clearBtn.addEventListener(
        "click",
        () => {

            localStorage.removeItem("cart");

            renderCart();

            updateCartCount();

        }
    );

}

container.innerHTML += `
<div class="cart-item">

    <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>Coffee Item</p>
    </div>

    <div class="cart-price">
        $${item.price}
    </div>

    <button
        class="remove-btn"
        data-index="${index}">
        Remove
    </button>

</div>
`;

container.innerHTML = `
<div class="empty-cart">
    <h2>Your Cart is Empty ☕</h2>
    <p>Add some coffee from the menu.</p>
</div>
`;