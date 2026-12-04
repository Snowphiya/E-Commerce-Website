

let popup = document.getElementById("popup");
let viewBtn = document.getElementById("viewBtn");
let closeBtn = document.getElementById("closeBtn");

if (viewBtn && popup) {

    viewBtn.onclick = function () {
        popup.style.display = "block";
    };

}

if (closeBtn && popup) {

    closeBtn.onclick = function () {
        popup.style.display = "none";
    };

}


let cart = JSON.parse(localStorage.getItem("iyanCart")) || [];

const openCartButton = document.getElementById("openCart");
const closeCartButton = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

if (openCartButton) {
    openCartButton.addEventListener("click", openCartDrawer);
}

if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCartDrawer);
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCartDrawer);
}


function openCartDrawer() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}


function closeCartDrawer() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
}


function addToCart(name, price, image) {

    const existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: Number(price),
            image: image,
            quantity: 1
        });

    }

    saveCart();
    renderCart();
    openCartDrawer();
}

function saveCart() {
    localStorage.setItem(
        "iyanCart",
        JSON.stringify(cart)
    );
}

function renderCart() {

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartSubtotal = document.getElementById("cartSubtotal");

    const emptyCart = document.getElementById("emptyCart");
    const cartFooter = document.getElementById("cartFooter");

    cartItems.innerHTML = "";

    let totalQuantity = 0;
    let subtotal = 0;


    if (cart.length === 0) {

        emptyCart.classList.add("show");
        cartFooter.style.display = "none";

    } else {

        emptyCart.classList.remove("show");
        cartFooter.style.display = "block";


        cart.forEach((product, index) => {

            totalQuantity += product.quantity;

            subtotal += product.price * product.quantity;


            const item = document.createElement("div");

            item.className = "cart-item";

            item.innerHTML = `

                <div class="cart-item-image">
                    <img src="${product.image}" 
                         alt="${product.name}">
                </div>

                <div class="cart-item-details">

                    <h4>${product.name}</h4>

                    <div class="cart-item-price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </div>

                    <div class="quantity-control">

                        <button onclick="changeQuantity(${index}, -1)">
                            −
                        </button>

                        <span>
                            ${product.quantity}
                        </span>

                        <button onclick="changeQuantity(${index}, 1)">
                            +
                        </button>

                    </div>

                    <button 
                        class="remove-item"
                        onclick="removeFromCart(${index})">

                        Remove

                    </button>

                </div>
            `;

            cartItems.appendChild(item);

        });
    }


    cartCount.textContent = totalQuantity;

    cartSubtotal.textContent =
        "₹" + subtotal.toLocaleString("en-IN");


    updateShippingMessage(subtotal);
}


function changeQuantity(index, change) {

    cart[index].quantity += change;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();
    renderCart();
}


function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();
    renderCart();
}


function updateShippingMessage(subtotal) {

    const shippingMessage =
        document.getElementById("shippingMessage");

    const freeShippingAmount = 499;

    if (subtotal === 0) {

        shippingMessage.textContent =
            "Free shipping available";

    } else if (subtotal >= freeShippingAmount) {

        shippingMessage.textContent =
            "You qualify for FREE shipping!";

    } else {

        const remaining =
            freeShippingAmount - subtotal;

        shippingMessage.textContent =
            `Add ₹${remaining} more for FREE shipping`;

    }
}


function checkoutCart() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }


    let message =
        "Hello Iyan Jewels! I would like to order:%0A%0A";


    cart.forEach(product => {

        message +=
            `${product.name} x${product.quantity} - ₹${product.price * product.quantity}%0A`;

    });


    const total =
        cart.reduce(
            (sum, product) =>
                sum + product.price * product.quantity,
            0
        );

        message += `%0ATotal: ₹${total}`;



   
   const phoneNumber = "916385665046";

window.open(
    `https://wa.me/${phoneNumber}?text=${message}`,
    "Order Placed"
);
}



renderCart();
document.addEventListener("DOMContentLoaded", function () {

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    function toast(message) {
        const box = $("#siteToast");
        if (!box) return;
        box.textContent = message;
        box.classList.add("show");
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => box.classList.remove("show"), 2200);
    }

    function openModal(id) {
        const modal = document.getElementById(id);
        if (modal) modal.classList.add("active");
    }

    function closeModal(id) {
        const modal = document.getElementById(id);
        if (modal) modal.classList.remove("active");
    }


    const menuBtn = document.getElementById("menuBtn");
    const mainNav = document.getElementById("mainNav");

    function closeMobileMenu() {
        if (!menuBtn || !mainNav) return;
        mainNav.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
    }

    function toggleMenu() {
        if (!menuBtn || !mainNav) return;
        const isOpen = mainNav.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }

    menuBtn?.addEventListener("click", toggleMenu);

    $$(".nav a").forEach(link => {
        link.addEventListener("click", function (e) {
            const target = this.getAttribute("href");
            if (!target || target === "#") return;

            const section = document.querySelector(target);
            if (section) {
                e.preventDefault();
                closeMobileMenu();
                section.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMobileMenu();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMobileMenu();
    });

    
    $(".logo")?.addEventListener("click", () => window.scrollTo({
        top: 0,
        behavior: "smooth"
    }));
    $(".logo")?.classList.add("nav-action");

   
    const searchIcon = $("#searchTrigger") || $(".icons .fi-rr-search");
    searchIcon?.addEventListener("click", () => {
        openModal("searchModal");
        setTimeout(() => $("#siteSearch")?.focus(), 100);
    });

    const searchInput = $("#siteSearch");
    const searchResults = $("#searchResults");

    function getProducts() {
        const products = [];

        $$(".card, .arrival-card, .best-card").forEach(card => {
            const title = card.querySelector("h2, h3");
            const image = card.querySelector("img");
            const priceText = card.querySelector(".price, .best-price")?.textContent || "";
            const priceMatch = priceText.replace(/,/g, "").match(/₹\s*(\d+)/);
            const price = priceMatch ? Number(priceMatch[1]) : 0;

            if (title && image) {
                products.push({
                    card,
                    name: title.textContent.trim(),
                    image: image.getAttribute("src"),
                    price
                });
            }
        });

        return products;
    }

    function showSearchResults(value = "") {
        const query = value.trim().toLowerCase();
        const products = getProducts().filter(p =>
            p.name.toLowerCase().includes(query)
        );

        searchResults.innerHTML = "";

        if (!query) {
            searchResults.innerHTML =
                "<p>Type a product name to search.</p>";
            return;
        }

        if (!products.length) {
            searchResults.innerHTML =
                "<p>No matching jewellery found.</p>";
            return;
        }

        products.forEach(product => {
            const item = document.createElement("div");
            item.className = "search-result";
            item.innerHTML = `<strong>${product.name}</strong> — ₹${product.price.toLocaleString("en-IN")}`;
            item.addEventListener("click", () => {
                closeModal("searchModal");
                product.card.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            });
            searchResults.appendChild(item);
        });
    }

    searchInput?.addEventListener("input", e =>
        showSearchResults(e.target.value)
    );

    
    let wishlist = JSON.parse(localStorage.getItem("iyanWishlist")) || [];

    function saveWishlist() {
        localStorage.setItem("iyanWishlist", JSON.stringify(wishlist));
    }

    function renderWishlist() {
        const list = $("#wishlistList");
        if (!list) return;

        if (!wishlist.length) {
            list.innerHTML = "<p>Your wishlist is empty.</p>";
            return;
        }

        list.innerHTML = "";

        wishlist.forEach((item, index) => {
            const row = document.createElement("div");
            row.className = "wishlist-item";
            row.innerHTML = `
                <span><strong>${item.name}</strong><br>₹${item.price.toLocaleString("en-IN")}</span>
                <button class="wishlist-remove" data-index="${index}">Remove</button>
            `;
            list.appendChild(row);
        });

        $$(".wishlist-remove").forEach(btn => {
            btn.addEventListener("click", () => {
                wishlist.splice(Number(btn.dataset.index), 1);
                saveWishlist();
                renderWishlist();
                toast("Removed from wishlist.");
            });
        });
    }

    function addWishlistFromCard(card) {
        const title = card.querySelector("h2, h3")?.textContent.trim();
        const priceText = card.querySelector(".price, .best-price")?.textContent || "";
        const match = priceText.replace(/,/g, "").match(/₹\s*(\d+)/);
        const price = match ? Number(match[1]) : 0;

        if (!title) return;

        const exists = wishlist.some(item => item.name === title);

        if (exists) {
            wishlist = wishlist.filter(item => item.name !== title);
            toast("Removed from wishlist.");
        } else {
            wishlist.push({ name: title, price });
            toast("Added to wishlist.");
        }

        saveWishlist();
        renderWishlist();
    }

   
    $$(".best-card .heart").forEach(heart => {
        heart.addEventListener("click", () => {
            const card = heart.closest(".best-card");
            addWishlistFromCard(card);
        });
    });

  
    const heartIcon = $("#wishlistTrigger") || $(".icons .fi-rr-heart");
    heartIcon?.addEventListener("click", () => {
        renderWishlist();
        openModal("wishlistModal");
    });

    const profileIcon = $("#profileTrigger") || $(".icons .fi-rr-user");

    function updateProfileUI() {
        const user = localStorage.getItem("iyanUser");
        const status = $("#profileStatus");
        const loginBtn = $("#loginButton");
        const logoutBtn = $("#logoutButton");

        if (user) {
            if (status) status.textContent = `Logged in as ${user}`;
            if (loginBtn) loginBtn.style.display = "none";
            if (logoutBtn) logoutBtn.style.display = "block";
        } else {
            if (status) status.textContent =
                "Login to save your wishlist and subscribe.";
            if (loginBtn) loginBtn.style.display = "block";
            if (logoutBtn) logoutBtn.style.display = "none";
        }
    }

    profileIcon?.addEventListener("click", () => {
        updateProfileUI();
        openModal("profileModal");
    });

    $("#loginButton")?.addEventListener("click", () => {
        const email = $("#loginEmail")?.value.trim();
        const password = $("#loginPassword")?.value.trim();

        if (!email || !password) {
            toast("Please enter email and password.");
            return;
        }

        localStorage.setItem("iyanUser", email);
        updateProfileUI();
        toast("Login successful.");
    });

    $("#logoutButton")?.addEventListener("click", () => {
        localStorage.removeItem("iyanUser");
        updateProfileUI();
        toast("Logged out.");
    });

   
    $$("[data-close]").forEach(btn => {
        btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    $$(".action-modal").forEach(modal => {
        modal.addEventListener("click", e => {
            if (e.target === modal) modal.classList.remove("active");
        });
    });

  
    $(".herobutton")?.addEventListener("click", () => {
        $("#best-sellers")?.scrollIntoView({ behavior: "smooth" });
    });

    
    $(".view-more")?.addEventListener("click", e => {
        e.preventDefault();
        $("#new-arrivals")?.scrollIntoView({ behavior: "smooth" });
    });

    
    $$(".card").forEach(card => {
        const buy = card.querySelector(".buy-btn");
        if (!buy) return;

        buy.addEventListener("click", () => {
            const title = card.querySelector("h2")?.textContent.trim();
            const priceText = card.querySelector(".price")?.textContent || "";
            const match = priceText.replace(/,/g, "").match(/₹\s*(\d+)/);
            const price = match ? Number(match[1]) : 0;
            const image = card.querySelector("img")?.getAttribute("src");

            if (title && price && image) {
                addToCart(title, price, image);
                toast("Added to cart. Continue to checkout.");
            }
        });
    });


    $$(".category-card button").forEach(button => {
        button.addEventListener("click", () => {
            const category = button.closest(".category-card")
                ?.querySelector("h3")?.textContent.trim();

            $("#jewellery")?.scrollIntoView({ behavior: "smooth" });
            toast(`Showing ${category || "jewellery"} collection.`);
        });
    });

    $$(".arrival-card").forEach(card => {
        const button = card.querySelector("button");
        if (!button) return;

        button.addEventListener("click", () => {
            const title = card.querySelector("h3")?.textContent.trim();
            const priceText = card.querySelector(".price")?.textContent || "";
            const match = priceText.replace(/,/g, "").match(/₹\s*(\d+)/);
            const price = match ? Number(match[1]) : 0;
            const image = card.querySelector("img")?.getAttribute("src");

            if (title && price && image) {
                addToCart(title, price, image);
                toast("Added to cart.");
            }
        });
    });

   
    $$(".best-card").forEach(card => {
        const title = card.querySelector("h3")?.textContent.trim();
        const priceText = card.querySelector(".best-price")?.textContent || "";
        const match = priceText.replace(/,/g, "").match(/₹\s*(\d+)/);
        const price = match ? Number(match[1]) : 0;
        const image = card.querySelector("img")?.getAttribute("src");

        const cartBtn = card.querySelector(".cart");
        const buyBtn = card.querySelector(".buy");

        cartBtn?.addEventListener("click", () => {
            if (title && price && image) {
                addToCart(title, price, image);
                toast("Added to cart.");
            }
        });

        buyBtn?.addEventListener("click", () => {
            if (title && price && image) {
                addToCart(title, price, image);
                toast("Added to cart. Open the cart to checkout.");
            }
        });
    });

    $(".instagram-btn")?.addEventListener("click", () => {
        window.open("https://www.instagram.com/iyan_jewels/", "_blank");
    });

    $$(".insta-card").forEach(card => {
        card.style.cursor = "pointer";
        card.addEventListener("click", () => {
            window.open("https://www.instagram.com/iyan_jewels/", "_blank");
        });
    });

    
    $("#subscribeButton")?.addEventListener("click", () => {
        const emailInput = document.querySelector(".subscribe input[type='email']");
        const email = emailInput?.value.trim();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            toast("Please enter a valid email address.");
            return;
        }

        if (!localStorage.getItem("iyanUser")) {
            openModal("profileModal");
            toast("Please login before subscribing.");
            return;
        }

        localStorage.setItem("iyanSubscriber", email);
        if (emailInput) emailInput.value = "";
        toast("Subscribed successfully. Your 10% offer is saved.");
    });

    
    const footerMap = {
        "Home": "#top",
        "New Arrivals": "#new-arrivals",
        "Jewellery": "#jewellery",
        "Best Sellers": "#best-sellers",
        "Offers": "#offers"
    };

    $$(".footer a").forEach(link => {
        const name = link.textContent.trim();

        if (name === "Shipping Policy") return;

        if (name === "FAQ") {
            link.href = "#";
            link.addEventListener("click", e => {
                e.preventDefault();
                toast("FAQ page can be connected next.");
            });
            return;
        }

        if (footerMap[name]) {
            link.href = footerMap[name];
            link.addEventListener("click", e => {
                e.preventDefault();
                if (name === "Home") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                    document.querySelector(footerMap[name])
                        ?.scrollIntoView({ behavior: "smooth" });
                }
            });
        }
    });

    const socialLinks = [
        ["fi-brands-instagram", "https://www.instagram.com/iyan_jewels/"],
        ["fi-brands-facebook", "https://www.facebook.com/"],
        ["fi-brands-whatsapp", "https://wa.me/916385665046"]
    ];

    socialLinks.forEach(([className, url]) => {
        const icon = document.querySelector("." + className);
        icon?.addEventListener("click", () => window.open(url, "_blank"));
        if (icon) icon.style.cursor = "pointer";
    });


    if (typeof renderCart === "function") renderCart();
});


function setupProductImageFlips(){
    const cards=document.querySelectorAll('.card, .arrival-card, .best-card');

    cards.forEach(card=>{
        const image=card.querySelector(':scope > img');
        if(!image || card.querySelector(':scope > .product-image-flip')) return;

        const sourceDetails=card.querySelector(':scope > .product-details, :scope > .product-description');

        const flip=document.createElement('div');
        flip.className='product-image-flip';
        flip.setAttribute('role','button');
        flip.setAttribute('tabindex','0');
        flip.setAttribute('aria-label','View product details');

        const inner=document.createElement('div');
        inner.className='product-image-flip-inner';

        const front=document.createElement('div');
        front.className='product-image-front';

        const back=document.createElement('div');
        back.className='product-image-back';

        const frontImage=image.cloneNode(true);
        front.appendChild(frontImage);

        const hint=document.createElement('span');
        hint.className='flip-image-hint';
        hint.textContent='Click image • View details';
        front.appendChild(hint);

        if(sourceDetails){
            if(sourceDetails.classList.contains('product-details')){
                const title=document.createElement('h4');
                title.textContent='Product Description';
                back.appendChild(title);

                const desc=sourceDetails.querySelector('.product-description');
                if(desc){
                    const p=document.createElement('p');
                    p.textContent=desc.textContent.trim();
                    back.appendChild(p);
                }

                const detailTitle=document.createElement('h5');
                detailTitle.textContent='Product Details';
                back.appendChild(detailTitle);

                sourceDetails.querySelectorAll('.detail-row').forEach(row=>{
                    const clone=document.createElement('div');
                    clone.className='flip-detail-row';
                    clone.innerHTML=row.innerHTML;
                    back.appendChild(clone);
                });
            }else{
                const title=document.createElement('h4');
                title.textContent='Product Description';
                back.appendChild(title);

                sourceDetails.querySelectorAll('p').forEach(p0=>{
                    const p=document.createElement('p');
                    p.innerHTML=p0.innerHTML;
                    back.appendChild(p);
                });
            }
        }

        const backHint=document.createElement('span');
        backHint.className='flip-image-hint';
        backHint.textContent='Click again • Back to image';
        back.appendChild(backHint);

        inner.appendChild(front);
        inner.appendChild(back);
        flip.appendChild(inner);

        image.replaceWith(flip);

        const toggle=()=>flip.classList.toggle('is-flipped');
        flip.addEventListener('click',toggle);
        flip.addEventListener('keydown',e=>{
            if(e.key==='Enter' || e.key===' '){
                e.preventDefault();
                toggle();
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', setupProductImageFlips);

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach(function(question) {
    question.addEventListener("click", function() {

        const item = this.closest(".faq-item");
        const icon = this.querySelector("span");

        // Close other open FAQ
        document.querySelectorAll(".faq-item.active").forEach(function(openItem) {
            if (openItem !== item) {
                openItem.classList.remove("active");

                const openIcon = openItem.querySelector(".faq-question span");
                if (openIcon) {
                    openIcon.textContent = "+";
                }
            }
        });

        // Open / close clicked FAQ
        item.classList.toggle("active");

        if (item.classList.contains("active")) {
            icon.textContent = "−";
        } else {
            icon.textContent = "+";
        }
    });
});
