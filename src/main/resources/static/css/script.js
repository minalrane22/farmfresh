// ================================
// FarmFresh Project - script.js
// ================================

// ----------- CART FUNCTIONALITY -----------
const cartLink = document.getElementById("cartLink");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalDisplay = document.getElementById("cartTotal");
const cartCountDisplay = document.querySelector(".cart-count");
let cart = [];

// Update Cart UI
function updateCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart-message">Your cart is empty</p>`;
    } else {
        cart.forEach((item, index) => {
            const itemDiv = document.createElement("div");
            itemDiv.classList.add("cart-item");
            itemDiv.innerHTML = `
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                    <div>
                        <strong>${item.name}</strong><br>
                        $${item.price.toFixed(2)} × ${item.quantity}
                    </div>
                    <button class="remove-btn" data-index="${index}">❌</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemDiv);
            total += item.price * item.quantity;
        });
    }

    cartTotalDisplay.textContent = total.toFixed(2);
    cartCountDisplay.textContent = cart.length;

    // Add event listeners for remove buttons
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            const i = e.target.getAttribute("data-index");
            cart.splice(i, 1);
            updateCart();
        });
    });
}

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", e => {
        const card = e.target.closest(".food-card");
        const name = card.querySelector("h3").textContent;
        const priceText = card.querySelector(".price").textContent.replace(/[^\d.]/g, "");
        const price = parseFloat(priceText);

        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        updateCart();
        alert(`${name} added to cart!`);
    });
});

// Open / Close Cart Modal
if (cartLink) {
    cartLink.addEventListener("click", e => {
        e.preventDefault();
        cartModal.style.display = "flex";
    });
}
if (closeCart) {
    closeCart.addEventListener("click", () => {
        cartModal.style.display = "none";
    });
}
window.addEventListener("click", e => {
    if (e.target === cartModal) {
        cartModal.style.display = "none";
    }
});

// ----------- FILTER BUTTONS (produce.html) -----------
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const category = btn.getAttribute("data-category");
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            foodCards.forEach(card => {
                if (category === "all" || card.getAttribute("data-category") === category) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

// ----------- CONTACT FORM (contact.html) -----------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", e => {
        e.preventDefault();
        alert("Thank you for contacting FarmFresh! We'll get back to you soon.");
        contactForm.reset();
    });
}

// ----------- CHECKOUT BUTTON -----------
const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty. Please add items before checking out.");
        } else {
            alert("Thank you for your purchase! Your fresh produce will be delivered soon 🍎🥕🥛");
            cart = [];
            updateCart();
            cartModal.style.display = "none";
        }
    });
}

// ----------- DYNAMIC FEATURED ITEMS (index.html) -----------
const featuredFoods = document.getElementById("featuredFoods");
if (featuredFoods) {
    const items = [
        {
            name: "Organic Apples",
            desc: "Crisp and sweet apples grown with care.",
            price: 3.5,
            img: "https://png.pngtree.com/png-vector/20241219/ourmid/pngtree-beautiful-red-apple-fruit-png-image_14810086.png"
        },
        {
            name: "Farm Carrots",
            desc: "Crunchy and fresh carrots from local farms.",
            price: 2.0,
            img: "https://png.pngtree.com/png-vector/20250701/ourlarge/pngtree-farm-fresh-carrots-with-lush-green-leaves-png-image_16594276.webp"
        },
        {
            name: "Organic Milk",
            desc: "Pure and creamy milk from grass-fed cows.",
            price: 4.25,
            img: "https://png.pngtree.com/png-vector/20240920/ourlarge/pngtree-fresh-milk-png-image_13878875.png"
        }
    ];

    items.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("food-card");
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="food-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <span class="price">$${item.price.toFixed(2)}</span>
                <button class="add-to-cart">Add to Cart</button>
            </div>
        `;
        featuredFoods.appendChild(div);
    });

    // Attach event listeners for newly added items
    document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", e => {
            const card = e.target.closest(".food-card");
            const name = card.querySelector("h3").textContent;
            const priceText = card.querySelector(".price").textContent.replace(/[^\d.]/g, "");
            const price = parseFloat(priceText);

            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            updateCart();
            alert(`${name} added to cart!`);
        });
    });
}



