import "./demo.css";
import { iterate, html } from "@utils/DOM.js";
import ImgDisplay from "@components/media/img/img.js";
import { initializeIcons } from "@assets/Icons/icons.js";
import { View, Column } from "@components/layouts/layout.js";
import Slider from "../../Components/carousel/slider/slider.js";
import { initializeActions, parseHTML } from "../../Utilities/DOM.js";

const testimonials = [
    {
        name: "Sarah Khali", img: "../../Assets/Images/hotel-pool-night.webp", review: `"Cravory is my happy place!
        The coffee is amazing, the vibe is cozy,
        and the staff are always friendly.
        Highly recommend!`, rating: 5
    },
    {
        name: "David Rawls", img: "../../Assets/Images/hotel-pool-night.webp", review: `"Best Pastries in town! 
        Love their chocolate croissant and cinnamon swirl."`, rating: 5
    },
    {
        name: "Amy Brown", img: "../../Assets/Images/hotel-pool-night.webp", review: `"Beautiful work with those eggless cakes of theirs. 
        Oh, and their kit kat cake was truly impressive as well. 5 stars!"`, rating: 5
    },
    {
        name: "Jessica Maltesers", img: "../../Assets/Images/hotel-pool-night.webp", review: `"The sourdough bread is to die for! 
        Fresh, soft, and full of flavor.`, rating: 5
    },
    {
        name: "Sophia Liberty", img: "../../Assets/Images/hotel-pool-night.webp", review: `"Cravory never disappoints.
        Top-notch quality, taste, and service."`, rating: 5
    },
    {
        name: "Michael Stewart", img: "../../Assets/Images/hotel-pool-night.webp", review: `"I always order my custom cakes fom them.
        Always perfect for every occasion"`, rating: 5
    },
];

function productCard() {
    return `
    <article class="product-card">
        <div class="card-header">
            <span class="product-category">Cold drink</span>
            <figure class="product-display">
                <img src="https://res.cloudinary.com/rkevllcx/image/upload/f_auto,q_auto/coffee-glass" alt="" class="product-img">
            </figure>
        </div>
        <div class="card-content">
            <div class="product-specs">
                <h4 class="product-name">
                    <a href="">Iced Matcha</a>
                </h4>
                <span class="product-price">$10</span>
            </div>
            <div class="product-tags">
                <span class="product-tag">Matcha</span>
                <span class="product-tag">Ice Cubes</span>
                <span class="product-tag">Honey</span>
                <span class="product-tag">Milk</span>
            </div>
            <menu class="card-actions">
                <div class="ratings">
                    ⭐
                </div>
                <button class="card-btn" aria-label="Add product to cart">
                    <span data-icon="plus"></span>
                </button>
            </menu>
        </div>
    </article>`;
};

function TestimonialCard(testimonial) {
    return `
    ${ Column({
        tagName: "article", className: "testimonial",
        content:
            `<p class="review">${ testimonial.review }</p>
            <div class="reviewer">
                ${ ImgDisplay({ src: testimonial.img, alt: `Image of ${ testimonial.name }`, className: "reviewer-img" }) }
                <div class="reviewer-info">
                    <h1>${ testimonial.name }</h1>
                    ${ iterate(testimonial.rating, `<span class="icon rating-icon" data-icon="rating"></span>`) }
                </div>
            </div>
        `}) }`
};

document.querySelector("main").append(View({
    className: "view", content:
        Slider(testimonials, {
            slidesPerView: 1, spaceBetween: 0, sliderHeight: "200px", noDisplay: "indicators",
            width: "400px", height: "500px", markup: (testimonial) => { return TestimonialCard(testimonial) }
        })
}));

function init_engine(content) {
    const root = document.querySelector(".app") || document.querySelector(".site");

    if (!root) {
        const newRoot = document.querySelector("main");
        if (!newRoot) throw new Error("No application root found!");
        newRoot.classList.add("app");
        if (content instanceof HTMLElement) {
            newRoot.append(content);
        } else if(typeof content === "string"){
            newRoot.append(parseHTML(`${ content }`));
        };
    };

    initializeIcons();
    initializeActions();
};

function Icon(icon) {
    return html`<span class="icon ${ icon }-icon" data-icon="${ icon }"></span>`;
};

//init_engine();
initializeIcons();