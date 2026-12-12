import "./cravory.css";
import { config } from "./modules/config.js";
import { init_engine } from "@utils/motus.js";
import { $, query, parseHTML, iterate } from "@utils/DOM.js";

let cart = [];

const actions = {
    showMenu: () => { query(".site-header").classList.toggle("hamburger") },
    sendEmail: (element) => {
        const form = element.closest(".email-form");
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            formData.append("access_key", "2754f49b-1543-4f88-bbde-f4298c06e99d");
            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                });
                const data = await response.json();
                if (response.ok) { Toast({ content: "Success! Your message has been sent." }); form.reset() }
                else { Toast({ content: `Error: ${ data.message }` }) };
            } catch (error) {
                Toast({ content: "Something went wrong. Please try again." });
            };
        });
    },
};

const sections = [];
const pages = {};

function Tab(links) {
    const tab = parseHTML(`<span class="tab"></span>`);
    for (const link of links) {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            links.forEach(link => { link.classList.remove("active") })
            link.classList.add("active");
            tab.style.width = `${ e.target.offsetWidth }px`;
            tab.style.left = `${ e.target.offsetLeft }px`;
        });
    };

    return tab;
};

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

function Footer(config) {
    const footer = parseHTML(`
    <div class="footer-grid">
        <div>
            <h2>
                <span class="footer-icon" data-icon="coffee"></span>
                ${ config.brandName }
            </h2>
            <p class="footer-content">
                Your ultimate destination for artisanal delights delivered right to your doorstep. Explore our curated
                selection of handcrafted pastries, breads, and cakes, crafted with care and delivered fresh to you.
            </p>
        </div>

        <div>
            <h4>Pages</h4>
            <div>
                ${ config.links.map(link => {
        return `
                    <a href="${ link.path }">${ link.anchor }</a>
                `}).join("") }
            </div>
        </div>

        <div>
            <h4>Resources</h4>
            <div>
                ${ config.resources.map(link => {
            return `
                    <a href="${ link.path }">${ link.anchor }</a>
                `}).join("") }
            </div>
        </div>

        <div class="social-section">
            <menu>
            ${ config.socials.map(social => {
                return `
                <a href="${ social.path }" class="social" title="${ social.name }" aria-label="Link to cravory's ${ social.name } account">
                    ${Motus.Icon(social.icon)}
                </a>
            `}).join("") }
            </menu>
            <p class="footer-contact-info">
                Subscribe to Cravory Bakery & Cafe's newsletter and discover the delightful
                treats we have planned for you.
            </p>
            <form class="email-form">
                ${Input({ id: "emailField", labelClass: "email-input", placeholder: "Your E-mail address", icon: "mail", className: "email-field" })}
                ${Button({ text: "Subscribe", className: "subscribe-btn" })}
            </form>
        </div>
    </div>`);
    return footer;
};

function mediaScroller(items) {
    return `
    ${ items.map((category) => `
        <div class="category">
            <a href="#/products-page?category=${ category.id }" class="category-img" data-category="${ category.id }"> 
                <img class="category-display-img" src="${ category.img }" alt="">
            </a>
            <span class="category-name">${ category.name }</span>
        </div>`).join("") }`;
};

function Chips(elements) {
    const chips = parseHTML(`
        ${ elements.map((chip) => {
        Button({
            text: chip.label,
            className: chip.className,
            events: { click: () => { chip.func() } }
        })
    }).join("") }`);

    return chips;
};

function Carousel(config) { };

function productCard_1(product) {
    return Motus.Column({
        tagName: "article", className: "product-card", attributes: [`data-product-id='${ product.id }'`],
        content: `<div class="card-header">
            <span class="product-category">${ product.category }</span>
            ${ Motus.ImgDisplay({
            className: "product-display",
            src: product.img, alt: `picture of ${ product.name }`
        }) }
        </div>
        <div class="card-content">
            <div class="column col-1">
                <h4 class="product-name">
                    <a href="#/products/${ product.id }">${ product.name }</a>
                </h4>
                <div class="product-tags">
                ${ product.tags.map(tag => {
            return `<span class="product-tag">${ tag }</span>`
        }).join("") }
                </div>
            </div> 
            <div class="column col-2">
                <span class="product-price">$${ product.price }</span>
                <menu class="card-actions">
                    ${ Motus.Button({
            className: "add-product-btn", iconOnly: true, icon: "plus", action: "addToCart",
            ariaLabel: `Add ${ product.name } to cart`, attributes: [`data-product-id='${ product.id }'`]
        }) }
                </menu>
            </div>
        </div>`,
    });
};

function productCard_2(product) {
    return Motus.Column({
        tagName: "article", className: "product-card", attributes: [`data-product-id="${ product.id }"`],
        content: `<div class="card-header">
            <span class="product-category" title="${ product.category }">${ Icon(product.category) }</span>
            <a href="#/products/${ product.id }">
                ${ Motus.ImgDisplay({
            src: product.img,
            className: "product-display", alt: `image of ${ product.name }`
        }) }
            </a>
        </div>
        <div class="product-content">
            <div class="product-specs">
                <h3 class="product-name">
                    <a href="#/products/${ product.id }">
                        ${ product.name }
                    </a>
                </h3>
                <p class="product-desc">
                    ${ product.desc === "" || !product.desc ? "No product description." : product.desc }
                </p>
            </div>
            <menu class="card-actions">
                ${ Motus.Button({ text: `Order Now ($${ product.price })`, className: "card-btn order-btn" }) }
                ${ Motus.Button({ icon: "plus", iconOnly: true, className: "card-btn add-product-btn" }) }
            </menu>
        </div>`});
};

function TestimonialCard(testimonial) {
    return `
    ${ Motus.Column({
        tagName: "article", className: "testimonial",
        content:
            `<p class="review">${ testimonial.review }</p>
            <div class="reviewer">
                ${ Motus.ImgDisplay({ src: testimonial.img, alt: `Image of ${ testimonial.name }`, className: "reviewer-img" }) }
                <div class="reviewer-info">
                    <h1>${ testimonial.name }</h1>
                    ${ iterate(testimonial.rating, Icon("rating")) }
                </div>
            </div>
        `}) }`
};

function homePage() {
    return parseHTML(`<section class="hero-section two-column" id="hero">
        <div class="hero-content">
            <small class="hero-subtext">Baked fresh. Made with love</small>
            <h1 class="hero-header">Freshly Baked Delights, Every Day</h1>
            <p class="hero-text">
                Discover the magic of freshly baked goodness. Handcrafted with love and the finest
                ingredients. Delight in every bite, every day.
            </p>
            <menu class="hero-actions">
                <a href="#/page/products-page" class="btn main-btn">
                    Order Now
                    ${ Motus.Icon("goArrow") }
                </a>
                <a href="#/page/branches" class="btn secondary-btn">
                    Explore our menu
                    ${ Motus.Icon("foodMenu") }
                </a>
            </menu>
        </div>
        ${ Motus.ImgDisplay({
        src: config.heroImg, className: "hero-img",
        fetchpriority: "high", loading: "eager"
    }) }
    </section>

    <section class="features-section">
        <div class="features wrapper">
        ${ config.features.map(feature => {
        return `<article class="feature">
                <span class="icon feature-icon" data-icon="${ feature.icon }"></span>
                <h2 class="feature-header">${ feature.header }</h2>
                <small class="feature-small">${ feature.small }</small>
                <p class="feature-content">${ feature.content }</p>
            </article>`
    }).join("") }
        </div>
    </section>

    <section class="categories-section" id="categories">
        <div class="wrapper">
            <h2 class="section-header">
                -Products and variations-
            </h2>
            <div class="categories">
                ${ mediaScroller(config.categories) }
            </div>
        </div>
    </section>

    <section class="specials-section">
        <div class="wrapper">
            <h2 class="section-header">-Our Most Loved Products-</h2>
            <div class="specials"></div>
        </div>
    </section>
    
    <section class="newsletter-section">
        <div class="wrapper two-column">  
            ${ Motus.ImgDisplay({ className: "section-img", src: "../../Assets/Images/3d-package.webp" }) }
            ${ Motus.Column({
        content: `<div class="section-content">
                <h2 class="section-header">-Get The Daily Dough-</h2>
                <p class="section-text">
                    Subscribe and experience the convenience of freshly baked goods delivered
                    right to your doorstep every day.
                </p>
            </div>
            <form class="email-form">
                ${ Motus.Input({ id: "emailField", className: "email-field", labelClass: "email-input", placeholder: "Your E-mail address", icon: "mail" }) }
                ${ Motus.Button({ className: "subscribe-btn", text: "Subscribe" }) }
            </form>`
    }) }
        </div>
    </section>

    <section class="products-section" id="products">
    <div class="wrapper products">
        <h2 class="section-header spaced">
            -Featured Products-
            <a href="#/menu" class="btn view-btn">
                View Menu
                ${ Motus.Icon("arrowRight") }
            </a>
        </h2>
        <div class="products-grid">
            ${ config.products.filter(product => product.popular).map((product) => {
        return productCard_2(product)
    }).join("") }
        </div>
    </div>
    </section>
    
    <section class="testimonials-section" id="testimonials">
        <span class="mark">${Icon("squareQuote")}</span>
        <div class="wrapper">
            <h2 class="section-header">-What our customers say-</h2>
            ${ Motus.View({
                viewHeight: "100%",
                content: Motus.Slider(config.testimonials, {
                    slidesPerView: 3, spaceBetween: 2, sliderHeight: "300px", noDisplay: "indicators",
                    width: "1000px", height: "400px", markup: (testimonial) => { return TestimonialCard(testimonial) }
                })
            }) }
        </div>
    </section>
    
    <section class="about-section" id="about">
        <div class="wrapper two-column">
            ${ Motus.ImgDisplay({ className: "about-img", src: config.aboutImg }) }
            <div class="section-content">
                <h2 class="section-header">Baked Fresh For You, Straight From The Oven</h2>
                <p class="section-text">
                    From our oven to your doorstep, each bite is a testament to our commitment to
                    quality and taste with every order. Experience the joy of indulging in bakery treats that are both
                    comforting and delicious, making every moment a celebration of flavor.
                </p>
                <a href="" class="secondary-btn btn">
                    Read More
                    ${ Motus.Icon("arrowRight") }
                </a>
            </div>
        </div>
    </section>`);
};

function router() { };

function renderApp() {
    $("siteHeader").append(NavBar(config));
    $("siteFooter").append(Footer(config));
    init_engine({ actions: actions }, [homePage()]);
};

renderApp();