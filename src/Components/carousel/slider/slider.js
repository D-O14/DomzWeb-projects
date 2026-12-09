import "./slider.css";
//import Button from "../../button/button";
import { attachEvents, iterate, setAttributes, parseHTML } from "@utils/DOM.js";

const root = document.documentElement;

function Button(config = {}) {
    return `<button type="${ config.type ?? "button" }" ${ config.iconOnly ? `aria-label="${ config.text ?? config.ariaLabel }"` : "" } 
        class="${ config.className ?? "motus-btn" }"  ${ config.id ? `id="${ config.id }"` : "" }
        ${ config.disabled ? `disabled` : "" } ${ config.action ? `data-action="${ config.action }"` : "" } 
        ${ setAttributes(config.attributes) }>
        ${ config.iconOnly ?
            `<span class="icon ${ config.icon }-icon" data-icon="${ config.icon ?? "" }"></span >` :
            `<span class="text">${ config.text }</span>
        ${ config.icon ? `<span class="icon ${ config.icon }-icon" data-icon="${ config.icon }"></span>` : "" }`
        }
        ${ config.children ?? "" }
        ${ config.loader ? `<span class="loader"></span>` : "" }
    </button>`
};

export default function Slider(slides = [], config = {}) {
    config = {
        loops: true,
        events: {
            mousedown: (e) => { lifecycles.dragStart(e) },
            mousemove: (e) => { lifecycles.dragging(e) },
        },
        autoSlides: false,
        ...config
    };

    const state = {
        startX: "",
        timeoutId: "",
        currentIndex: 0,
        isDragging: false,
        startScrollLeft: "",
    };

    const lifecycles = {
        slideTo: (direction) => {
            config.slidesPerGroup === config.slidesPerView ?
                sliderElement.scrollBy({
                    left: direction * slider.clientWidth,
                    behavior: "smooth"
                }) : sliderElement.scrollBy({
                    left: direction * config.slidesPerView,
                    behavior: "smooth"
                });
        },

        slideLoop: () => {
            switch (Math.ceil(sliderElement.scrollLeft)) {
                case 0:
                    sliderElement.scrollBy({ left: sliderElement.scrollWidth - (2 * sliderElement.offsetWidth) });
                    break;
                case sliderElement.scrollWidth - sliderElement.offsetWidth:
                    sliderElement.scrollBy({ left: sliderElement.offsetWidth });
                    break;
            };
        },

        dragStart: (event) => {
            state.isDragging = true;
            state.startX = event.pageX;
            slider.classList.add("dragging");
            state.startScrollLeft = sliderElement.scrollLeft;
        },

        dragging: (event) => {
            if (!state.isDragging) return;
            sliderElement.scrollBy({ left: state.startScrollLeft - (event.pageX - state.startX) });
        },

        dragStop: () => {
            state.isDragging = false;
            slider.classList.remove("dragging");
        },

        startAutoSlide: () => {
            if (state.timeoutId) return;
            state.timeoutId = setInterval(() => {
                console.log("*Slides automatically*");
                sliderElement.scrollBy({
                    left: config.slidesPerView,
                    behavior: "smooth"
                });
            }, config.interval ?? 4000);
        },

        stopAutoSlide: () => {
            clearInterval(state.timeoutId);
            state.timeoutId = null;
        },
    };

    const views = {
        vertical: () => { return parseHTML(``) },
        horizontal: () => { return parseHTML(``) },
        bidirectional: () => { return parseHTML(``) }
    };

    const mode = config.scrollMode ?? "horizontal";

   //const slider = views[mode]();
    const slider = parseHTML(`
    <div class="slider">
        <div class="slides">
        ${ slides.map(slide => config.markup(slide)).join("") }
        </div>
        <menu class="slider-controls">
            ${ Button({ className: "slider-btn prev-slide-btn", ariaLabel: "Move to previous slide", iconOnly: true, icon: "arrowLeft", attributes: ["data-direction='-1'"] }) }
            ${ Button({ className: "slider-btn next-slide-btn", ariaLabel: "Move to next slide", iconOnly: true, icon: "arrowRight", attributes: ["data-direction='1'"] }) }
        </menu>
        <div class="indicators">
            ${ iterate(slides.length, `<span class="indicator"></span>`) }
        </div>
    </div>`);

    const sliderElement = slider.querySelector(".slides");
    const sliderBtns = slider.querySelectorAll(".slider-btn");
    const sliderElementChildren = [...sliderElement.children];
    const firstChildWidth = sliderElement.firstElementChild.offsetWidth;
    const elementPerView = Math.round(sliderElement.offsetWidth / firstChildWidth);

    if (!views[mode]) {
        throw new Error(`Unsupported scroll mode: ${ mode }`)
    }; 

    if (config.loops) {
        sliderElementChildren.slice(-elementPerView).reverse().forEach(element => {
            sliderElement.insertAdjacentHTML("afterbegin", element.outerHTML);
        });

        sliderElementChildren.slice(0, elementPerView).forEach(element => {
            sliderElement.insertAdjacentHTML("beforeend", element.outerHTML);
        });

        sliderElement.addEventListener("scroll", () => {
            lifecycles.slideLoop(
                sliderElementChildren,
                elementPerView
            );
        })
    };

    if (config.autoSlides) {
        lifecycles.startAutoSlide();
        sliderElement.addEventListener("mouseenter", () => { lifecycles.stopAutoSlide() });
        sliderElement.addEventListener("mouseleave", () => { lifecycles.startAutoSlide() });
    };

    if (config.noDisplay) { slider.querySelector(`.${config.noDisplay}`).classList.add("no-display") };

    for (const button of sliderBtns) {
        button.addEventListener("click", () => {
            lifecycles.slideTo(button.dataset.direction);
        });
    };

    root.style.setProperty("--width", config.width ?? `1000px`);
    root.style.setProperty("--height", config.height ?? `400px`);
    root.style.setProperty("--slidesPerView", config.slidesPerView ?? 3);
    root.style.setProperty("--slider-width", config.sliderWidth ?? `100%`);
    root.style.setProperty("--slider-height", config.sliderHeight ?? `100%`);
    root.style.setProperty("--spaceBetween", `${ config.spaceBetween ?? 2}em`);

    [...sliderElement.children].forEach(child => { child.classList.add("slide") });
    document.addEventListener("mouseup", () => { lifecycles.dragStop() });
    attachEvents(sliderElement, config.events);

    return slider;
};