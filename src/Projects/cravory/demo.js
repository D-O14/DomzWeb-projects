import "./demo.css";
import { init_engine } from "@utils/motus.js";
import { read, save } from "../../utilities/database";
import { initializeIcons } from "@assets/Icons/icons.js";
import { attachEvents, $, parseHTML } from "@utils/DOM.js";

const cart_key = "your-cravory-cart";
const selected_key = "selected-items";
const wishlist_key = "your-cravory-wishlist";

let dialogInstance;
let confirmAction;
let cancelAction;

let user = {
    email: "",
    name: "John",
    address: "",
    phoneNo: "",
};
let isEmpty;
let isLoggedIn = true;
let selectionMode = false;
let cart = read(cart_key, []);
let wishlist = read(wishlist_key, []);
let selected = read(selected_key, new Set());

const isSelected = (id) => selected.has(id);
const inCart = (id) => cart.some(cartItem => cartItem.id === id);
const inWishlist = (id) => wishlist.some(item => item.id === id);
const findCartItem = (id) => cart.find(cartItem => cartItem.id === id);
const findProduct = (id) => products.find(product => product.id === id);

const actions = {
    openCart: () => { $("cart").classList.toggle("open") },

    closeCart: () => { $("cart").classList.remove("open") },

    addToCart: (element) => {
        const id = element.dataset.productId;
        const product = findProduct(id);

        if (!product) return;

        const item = findCartItem(id);
        const quantity = (item ? item.quantity : 0) + product.quantity;

        if (item) {
            item.quantity = quantity;
            item.price = product.price * quantity;
        } else {
            cart = [...cart, {
                id: product.id,
                img: product.img,
                name: product.name,
                unit: product.unit,
                quantity: quantity,
                price: product.price,
                category: product.category,
                unitPrice: product.unitPrice,
            }];
            console.log({
                message: `${ product.name } has been added to cart!`,
                action: Button({ text: "Dismiss" }),
            }); // toast
        };

        renderCart();
        save(cart_key, cart);
        actions.updateProduct(id);
        if (selectionMode) {
            actions.updateSelectionMode();
        };
    },

    addToWishList: (id) => {
        const product = findProduct(id);

        if (!product) return false;
        if (inWishlist(id)) return false;

        wishlist = [...wishlist, {
            id: product.id,
            img: product.img,
            name: product.name,
            price: product.price,
        }];

        console.log(`${ product.name } has been added to wishlist`) // toast;

        actions.syncWishList(id);
        save(wishlist_key, wishlist);

        return true;
    },

    toggleWishList: (element) => {
        const id = element.dataset.productId;
        const product = findProduct(id);

        if (!product) return;
        if (inWishlist(id)) {
            wishlist = wishlist.filter((listItem) => {
                return listItem.id !== id
            });
            console.log(`${ product.name } has been removed from wishlist`) // toast;
        } else {
            wishlist = [...wishlist, {
                id: product.id,
                name: product.name,
                price: product.price,
            }];
            console.log(`${ product.name } has been added to wishlist`) // toast;
        };

        actions.syncWishList(id);
        save(wishlist_key, wishlist);
    },

    syncWishList: (id) => {
        const saved = inWishlist(id);
        const product = findProduct(id);

        document.querySelectorAll(".wishlist-btn").forEach(btn => {
            if (btn.dataset.productId !== id) return;

            btn.classList.toggle("in-wishlist", saved);
            btn.setAttribute("aria-pressed", saved);
            btn.ariaLabel = saved ? `remove ${ product.name } from wishlist` :
                `add ${ product.name } from wishlist`;
        });
    },

    removeFromCart: (element) => {
        const dialog = $("confirmDialog");
        const id = element.dataset.productId;

        dialog.querySelectorAll("button").forEach(btn => {
            btn.addEventListener("click", () => { dialog.close(btn.value) });
        });

        dialog.addEventListener("close", () => {
            const choice = dialog.returnValue;
            if (!["remove", "save"].includes(choice)) return;

            if (choice === "save") {
                const added = actions.addToWishList(id);
                if (!added) { console.log("This item is already in your wishlist") };
                console.log("Item has been moved to wishlist"); // toast
            };

            if (choice === "remove") {
                console.log("Item has been removed from cart");
                /*console.log({
                    message: `${ findCartItem(id).name } has been removed from cart`,
                    action: Button({ text: "Undo?" })
                }); // toast*/
            };

            cart = cart.filter((cartItem) => {
                return cartItem.id !== id
            });

            renderCart();
            selected.delete(id);
            save(cart_key, cart);
            actions.updateProduct(id);
            save(selected_key, selected);
            if (selectionMode) {
                actions.syncSelected();
                actions.updateSelectionMode();
            };
        });

        dialog.returnValue = "";
        dialog.showModal();
    },

    updateProduct: (id) => {
        const button = [...document.querySelectorAll(".add-product-btn")].find(btn =>
            btn.dataset.productId === id
        );

        if (!button) return;
        const item = findCartItem(id);
        button.querySelector(".text").textContent = item ? item.quantity : "Add to Cart";
    },

    syncQty: (id) => {
        const item = findCartItem(id);
        const quantity = item ? item.quantity : 0;

        document.querySelectorAll(`[data-product-id="${ id }"]`).forEach(element => {
            if (element.classList.contains("add-product-btn")) { element.querySelector(".text").textContent = quantity || "Add to Cart" };
            if (element.classList.contains("item-quantity")) { element.textContent = quantity };
        })
    },

    syncSelected: () => {
        const checkbox = document.querySelector(".select-all");
        const checkboxes = document.querySelectorAll(".item-select");

        const selectedCount = selected.size;
        const totalCount = checkboxes.length;

        checkboxes.forEach(select => {
            select.checked = isSelected(select.id);
        });

        checkbox.checked = totalCount > 0 && selectedCount === totalCount;
        checkbox.indeterminate = selectedCount > 0 && selectedCount < totalCount;

        save(selected_key, selected);
    },

    setQty: (id, delta) => {
        const item = findCartItem(id);
        const product = findProduct(id);

        if (!item) return;
        if (!product) return;

        const unitPrice = product.price;
        const newQty = item.quantity + delta;

        if (newQty < product.quantity) return;

        item.quantity = newQty;
        item.price = unitPrice * item.quantity;

        renderCart();
        actions.syncQty(id);
        save(cart_key, cart);
    },

    incrQty: (element) => { actions.setQty(element.dataset.productId, 1) },

    decrQty: (element) => { actions.setQty(element.dataset.productId, -1) },

    select: (element) => {
        const id = element.id;

        selected.has(id) ?
            selected.delete(id) :
            selected.add(id);

        actions.syncSelected();
        actions.updateSelectionMode();
        save(selected_key, selected);
    },

    selectAll: () => {
        if (cart.length > 0 && cart.every(item => isSelected(item.id))) {
            selected.clear();
        } else {
            cart.forEach(cartItem => {
                selected.add(cartItem.id);
            });
        };

        actions.syncSelected();
        actions.updateSelectionMode();
        save(selected_key, selected);
    },

    removeSelected: () => {
        isEmpty = selected.size === 0;
        if (isEmpty) {
            console.log("Please select at least 1 item to delete") //toast 
        } else {
            selected.forEach((selected) => {
                const item = $("cart").querySelector(`[data-product-id="${ selected }"]`);
                actions.removeFromCart(item);
            });
            console.log({
                message: "The selected items have been removed from cart",
                action: Button({ text: "Undo?" })
            }); // toast
        };
    },

    toggleSelectionMode: () => {
        selectionMode = !selectionMode;

        if (!selectionMode) {
            selected.forEach(selectedItem => {
                selected.delete(selectedItem);
            });
            actions.syncSelected();
        };

        actions.updateSelectionMode();
    },

    updateSelectionMode: () => {
        const cart = $("cart");
        isEmpty = selected.size === 0;
        const cartItems = cart.querySelectorAll(".cart-item");
        const checkoutBtn = cart.querySelector(".checkout-btn");
        const selectedCount = cart.querySelector(".selected-count");

        cartItems.forEach(cartItem => {
            cartItem.querySelector(".header-actions").classList.toggle("selecting", selectionMode);
        });

        cart.querySelector(".enable-select-btn").textContent =
            selectionMode ? "Cancel Selection" : "Select";

        selectedCount.innerHTML = `${ getSelectedCount() } Selected`;

        selectedCount.classList.toggle("visible", selectionMode);

        checkoutBtn.innerHTML =
            selectionMode ? `Checkout Selected ($${ getSelectedTotal() })` : `Checkout ($${ getCartTotal() })`;

        checkoutBtn.classList.toggle("disabled", selectionMode && isEmpty);

        cart.querySelector(".cart-indicator").classList.toggle("visible", selectionMode);
        cart.querySelector(".cart-actions-inner").classList.toggle("selection-mode", selectionMode);
    },

    checkout: () => {
        const checkoutItems = selectionMode ?
            cart.filter(cartItem => { return isSelected(cartItem.id) }) :
            [...cart];
        checkoutItems.forEach(checkoutItem => {
            console.log(checkoutItem);
        });
    },
};

const products = [
    { id: "matcha-latte", name: "Matcha Latte", unit: "cup", unitPrice: 4.00, price: 4.00, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], quantity: 1, },
    { id: "mocha-frappe", name: "Mocha Frappe", unit: "cup", unitPrice: 4.00, price: 4.00, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/spiced-latte.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true, quantity: 1, },
    { id: "choco-cake", name: "Chocolate Cake", unit: "cup", unitPrice: 3.05, price: 3.05, category: "croissant", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/seasoned-cappucino.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true, quantity: 1, },
    { id: "iced-latte", name: "Iced Latte", unit: "cup", unitPrice: 4.00, price: 4.00, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/side-view-macchiato.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true, quantity: 1, },
    { id: "strawberry-cake", name: "Iced Coffee", unit: "cup", unitPrice: 3.05, price: 3.05, category: "croissant", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/coffee-mug.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true, quantity: 1, },
    { id: "caramel-macchiato", name: "Macchiato", unit: "cup", unitPrice: 4.00, price: 4.00, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/chocolate-drink.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true, quantity: 1, },
    { id: "capuccino", name: "Capuccino", unit: "cup", unitPrice: 3.00, price: 3.00, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "https://res.cloudinary.com/rkevllcx/image/upload/f_auto,q_auto/coffee-glass", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true, quantity: 1, },
];

function getCartTotal() {
    return cart.reduce((sum, currentItem) => {
        return sum + currentItem.price;
    }, 0).toPrecision(3);
};

function getCartCount() {
    return cart.reduce((sum, item) => {
        return sum + item.quantity
    }, 0);
}

function getSelectedTotal() {
    return getSelectedItems().reduce((total, selected) => {
        return total + selected.price
    }, 0).toPrecision(3);
}

function getSelectedCount() {
    return `${ getSelectedItems().reduce((sum, item) => {
        return sum + item.quantity
    }, 0) } / ${ getCartCount() }`;
}

function getSelectedItems() {
    return cart.filter((cartItem) => {
        return isSelected(cartItem.id);
    });
}

function NavBar(config) {
    const navbar = parseHTML(`
        <nav class= "site-navbar">
          <a href="#/" class="logo">
            ${ Icon(config.logo) }
            <span class="brand-name">
                <!--${ config.brandName }-->
                <span>
                    <span class="covered">Cra</span>vory
                </span>
                <small>
                    <span class="covered">Bak</span>ery & Cafe
                </small>
            </span>
            ${ Motus.Icon("coffee") }
          </a>
          <div class="navbar">
            <ul class="nav-links">
            ${ config.links.map(navlink => {
        return `<li>
                <a href="${ navlink.path }" class="nav-item ${ navlink.className ? navlink.className : "" }">${ navlink.anchor }</a>
            </li>`
    }).join("") }
            </ul>
          </div>
          <menu class="nav-menu">
            ${ Button({ className: "user-btn", icon: "account", iconOnly: true, ariaLabel: "Become a user", attributes: ["title='Become a user'"] }) }
            ${ Button({ className: "cart-btn", icon: "shoppingCart", iconOnly: true, ariaLabel: "Open your cart", children: `<span class="cart-count" id="cartCount"> ${ cart.length }</span>` }) }
            ${ Button({ className: "nav-toggle", icon: "menubar", children: Motus.Icon("close"), action: "showMenu", iconOnly: true, ariaLabel: "Toggle navbar menu" }) }
          </menu>
      </nav>`);

    const links = navbar.querySelectorAll("a");
    navbar.querySelector(".nav-links").after(Tab(links));
    return navbar;
};

function checkbox(config = {}) {
    return `<label ${ config.id ? `for="${ config.id }"` : "" } 
    ${ config.labelRef ? `class="${ config.labelRef }"` : "" }>
    <input type="checkbox" ${ config.checked ? `checked` : "" } 
    ${ config.id ? `id="${ config.id }"` : "" }
    ${ config.className ? `class="${ config.className }"` : "" } 
    ${ config.action ? `data-action="${ config.action }"` : "" }>
    <span class="custom-checkbox"></span>
</label>`;
};

function renderCart() {
    isEmpty = cart.length === 0;
    $("cart").innerHTML =
        `<div class="cart-header">
            <h2>
                Your Cart
                <span class="cart-count">
                    ${ getCartCount() }
                </span>
            </h2>
            <button class="close-cart-btn" data-action="closeCart" aria-label="close your cart">
                <span class="icon close-icon" data-icon="close"></span>
            </button>
        </div>
        <div class="cart-actions">
            ${ isEmpty ? "" : `<menu class="cart-actions-trigger">
                <span class="selected-count">${ getSelectedCount() } Selected</span>
                <button class="enable-select-btn" data-action="toggleSelectionMode">Select</button>
            </menu>`}
            <div class="cart-actions-inner">
                <menu class="cart-actions-content">
                    ${ checkbox({ labelRef: "select-label", className: "select-all", action: "selectAll" }) }
                    <button class="delete-selected-btn" data-action="removeSelected">
                        <span class="icon delete-icon" data-icon="delete"></span>
                    </button>
                </menu>
            </div>
        </div>
        <div class="cart-content ${ isEmpty ? "empty" : "" }">
            ${ isEmpty ? `<p>Nothing here yet.</p>` :
            cart.map((cartItem) => {
                return `
                <article class="cart-item" data-product-id="${ cartItem.id }">
                <div class="item-header">
                    <a href="#" class="item-display">
                        <figure>
                            <img
                            src="${ !cartItem.img || cartItem.img === "" ? "../../Assets/Illustrations/image-placeholder.svg" : cartItem.img }" 
                            alt="image of ${ cartItem.name }">
                        </figure>
                    </a>
                    <span class="item-category">${ cartItem.category }</span>
                    <menu class="header-actions">
                        ${ checkbox({ className: "item-select", id: cartItem.id, action: "select" }) }
                        ${ isLoggedIn ? `<button data-product-id="${ cartItem.id }" aria-label="add ${ cartItem.name } to wishlist" 
                        class="wishlist-btn ${ inWishlist(cartItem.id) ? "in-wishlist" : "" }" data-action="toggleWishList">
                            <span class="icon heart-icon" data-icon="heart"></span>
                        </button>` : "" }
                    </menu>
                </div>
                <div class="item-content">
                    <div class="item-specs">
                        <h3 class="item-name">
                            ${ cartItem.name }
                            <small class="item-unit-price">
                                per ${ cartItem.unit } ($${ cartItem.unitPrice.toPrecision(3) })
                            </small>
                        </h3>
                        <span class="item-price">
                            $${ cartItem.price.toPrecision(3) }
                        </span>          
                    </div>
                    <menu class="item-actions">
                        <div class="quantity-counter">
                            <button class="btn count-btn" data-action="incrQty" data-product-id="${ cartItem.id }"
                                aria-label="increase product quantity">
                                <span class="icon plus-icon" data-icon="plus"></span>
                            </button>
                            <span class="item-quantity" data-product-id="${ cartItem.id }">${ cartItem.quantity }</span>
                            <button class="btn count-btn" data-action="decrQty" data-product-id="${ cartItem.id }"
                                aria-label="decrease product quantity">
                                <span class="icon minus-icon" data-icon="minus"></span>
                            </button>
                        </div> 
                        <button data-product-id="${ cartItem.id }" aria-label="Remove ${ cartItem.name } from cart" class="remove-item-btn"
                            data-action="removeFromCart">
                            <span class="icon delete-icon" data-icon="delete"></span>
                        </button>
                    </menu>
                </div>
            </article>`
            }).join("") }
        </div>
        <div class="cart-footer">
            <span class="cart-indicator">Now displaying price of selected items</span>
            <menu>
                <a href="#/checkout" data-action="checkout" class="btn checkout-btn ${ isEmpty ? "disabled" : "" }">
                    Checkout ($${ getCartTotal() })
                </a>
            </menu>
        </div>`;
    initializeIcons();
    if (selectionMode) { actions.syncSelected() };
};

function ProductCard(product) {
    const item = findCartItem(product.id);
    return `<article data-product-id="${ product.id }">
        ${ isLoggedIn ? Motus.Button({
        icon: "heart",
        iconOnly: true,
        attributes: [`data-product-id="${ product.id }"`],
        action: "toggleWishList",
        ariaLabel: inWishlist(product.id) ? `remove ${ product.name } from wishlist` :
            `add ${ product.name } to wishlist`,
        className: `wishlist-btn ${ inWishlist(product.id) ? "in-wishlist" : "" }`
    }) : "" }
        <p>${ product.name }</p>
        ${ Motus.Button({
        action: "addToCart",
        text: inCart(product.id) ? `${ item.quantity }` : "Add to Cart",
        className: "add-product-btn",
        attributes: [`data-product-id="${ product.id }"`]
    }) }
    </article>`;
};

let dialogInitialized;
const defaults = {
    title: "",
    content: "",
    onCancel: null,
    onConfirm: null,
    cancelText: "Cancel",
    confirmText: "Confirm",
};

/*function Dialog(config = {}) {
    const defaults = {
        title: "",
        content: "",
        onCancel: null,
        onConfirm: null,
        cancelText: "Cancel",
        confirmText: "Confirm",
    };

    if (!dialogInstance?.isConnected) { 
        dialogInstance = document.getElementById("motusDialog");
    };

    if (!dialogInstance) {
        dialogInstance = create();
        //document.body.append(dialogInstance);
    };

    if (!dialogInstance.dataset.init) {
        bindEvents(dialogInstance);
        dialogInstance.dataset.init = true;
    };

    configure(dialogInstance, config);

    if (!dialogInstance.open) {
        dialogInstance.showModal()
    };

    function create() {
        return parseHTML(`
            <dialog id="motusDialog"
            ${ config.className ? `class="${ config.className }"` : "" }>
                <h2 class="title"></h2>
                <p class="content"></p>
                <menu class="dialog-actions">
                    ${ Motus.Button({ text: "", className: "dialog-confirm"}) }
                    ${ Motus.Button({ text: "", className: "dialog-cancel"}) }
                </menu>
            </dialog>`)
    };

    function bindEvents(dialog) { 
        const cancelBtn = dialog.querySelector(".dialog-cancel");
        const confirmBtn = dialog.querySelector(".dialog-confirm");

        confirmBtn.addEventListener("click", () => { confirmAction?.() });
        cancelBtn.addEventListener("click", () => { cancelAction?.() });
    };

    function configure(dialog, config = {}) {
        const currentConfig = {
            ...defaults,
            ...config
        };

        const cancelBtn = dialog.querySelector(".dialog-cancel");
        const confirmBtn = dialog.querySelector(".dialog-confirm");

        dialog.className = config.className ? config.className : "";
        dialog.querySelector(".title").textContent = currentConfig.title;
        dialog.querySelector(".content").textContent = currentConfig.content;
        cancelBtn.querySelector(".text").textContent = currentConfig.cancelText;
        confirmBtn.querySelector(".text").textContent = currentConfig.confirmText;

        cancelAction = currentConfig.onCancel;
        confirmAction = currentConfig.onConfirm;
    };

    return dialogInstance;
};*/

function Dialog(config = {}) {
    if (!dialogInstance?.isConnected) {
        dialogInstance = document.getElementById("motusDialog");
    }

    if (!dialogInstance) {
        dialogInstance = create();
        document.body.append(dialogInstance);
    }

    if (!dialogInitialized) {
        bindEvents(dialogInstance);
        dialogInitialized = true;
    }

    configure(dialogInstance, config);

    if (!dialogInstance.open) {
        dialogInstance.showModal();
    }

    function create() {
        return parseHTML(`
        <dialog id="motusDialog">
            <h2 class="title"></h2>
            <p class="content"></p>
            <menu class="dialog-actions">
                ${ Motus.Button({
            text: "",
            className: "dialog-confirm"
        }) }
                ${ Motus.Button({
            text: "",
            className: "dialog-cancel"
        }) }
            </menu>
        </dialog>
    `);
    }

    function bindEvents(dialog) {
        const cancelBtn = dialog.querySelector(".dialog-cancel");
        const confirmBtn = dialog.querySelector(".dialog-confirm");

        /*confirmBtn.addEventListener("click", () => {
            confirmAction?.();
        });

        cancelBtn.addEventListener("click", () => {
            cancelAction?.();
        });*/
    }

    function configure(dialog, config = {}) {
        const currentConfig = {
            ...defaults,
            ...config
        };

        const cancelBtn = dialog.querySelector(".dialog-cancel");
        const confirmBtn = dialog.querySelector(".dialog-confirm");

        dialog.className = config.className ?? "";

        dialog.querySelector(".title").textContent =
            currentConfig.title;

        dialog.querySelector(".content").textContent =
            currentConfig.content;

        cancelBtn.querySelector(".text").textContent =
            currentConfig.cancelText;

        confirmBtn.querySelector(".text").textContent =
            currentConfig.confirmText;

        cancelBtn.hidden = config.cancelText === null;

        confirmAction = currentConfig.onConfirm;
        cancelAction = currentConfig.onCancel;
    }

    return dialogInstance;
}


//return Dialog;


init_engine({ actions: actions },
    [/*products.map(product => ProductCard(product)).join(""),*/
        Dialog({
            id: "confirmDialog",
            className: "confirm-dialog",
            title: "Remove from Cart?",
            content: `Are you sure you want to remove this 
        item from your cart?`,
            confirmText: "Remove Item",
            cancelText: "Save for later"
        })]);

//renderCart();