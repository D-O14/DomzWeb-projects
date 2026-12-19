import "./slider.css";
import Button from "../../button/button";
import { attachEvents, iterate, parseHTML } from "@utils/DOM.js";

const root = document.documentElement;

export default function Slider(slides = [], config = {}) {
    config = {
        loops: true,
        events: {
            mousedown: (e) => { lifecycles.dragStart(e) },
            mousemove: (e) => { lifecycles.dragging(e) },
        },
        autoSlides: false,
        scrollMode: "horizontal",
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
            sliderElement.classList.add("dragging");
            state.startScrollLeft = sliderElement.scrollLeft;
        },

        dragging: (event) => {
            if (!state.isDragging) return;
            sliderElement.scrollBy({ left: state.startScrollLeft - (event.pageX - state.startX) });
        },

        dragStop: () => {
            state.isDragging = false;
            sliderElement.classList.remove("dragging");
        },

        startAutoSlide: () => {
            if (state.timeoutId) return;
            state.timeoutId = setInterval(() => {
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

        navigate: () => {
            let scrollValue = Math.round(sliderElement.scrollLeft);
            const buttons = document.querySelectorAll(".slider-btn");
            let scrollableWidth = sliderElement.scrollWidth - sliderElement.clientWidth;
            scrollValue > 0 ? buttons[0].classList.remove("hidden") : buttons[0].classList.add("hidden");
            scrollableWidth > scrollValue ? buttons[1].classList.remove("hidden") : buttons[1].classList.add("hidden");
        },
    };

    const slider = parseHTML(`
    <div class="slider">
        <div class="slides ${ config.scrollMode === "vertical" ? "vertical" : "" }">
        ${ slides.map(slide => config.markup(slide)).join("") }
        </div>
        <menu class="slider-controls">
            ${ Button({
        className: "slider-btn prev-slide-btn", ariaLabel: "Move to previous slide", iconOnly: true, icon: "arrowLeft", events: {
                    click: () => {
                lifecycles.slideTo(-1);
                config.scrollMode === "bidirectional" ? lifecycles.navigate() : "";
            }
        }
    }) }
            ${ Button({
        className: "slider-btn next-slide-btn", ariaLabel: "Move to next slide", iconOnly: true, icon: "arrowRight", events: {
                    click: () => {
                lifecycles.slideTo(1);
                config.scrollMode === "bidirectional" ? lifecycles.navigate() : "";
            }
        }
    }) }
        </menu>
        <div class="indicators">
            ${ iterate(slides.length, `<span class="indicator"></span>`) }
        </div>
    </div>`);

    const sliderElement = slider.querySelector(".slides");
    const sliderElementChildren = [...sliderElement.children];
    const firstChildWidth = sliderElement.firstElementChild.offsetWidth;
    const elementPerView = Math.round(sliderElement.offsetWidth / firstChildWidth);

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

    if (config.noDisplay) {
        slider.querySelectorAll(`.${ config.noDisplay }`).forEach(element => {
            element.classList.add("no-display")
        });
    };

    root.style.setProperty("--width", config.width ?? `1000px`);
    root.style.setProperty("--height", config.height ?? `400px`);
    root.style.setProperty("--slidesPerView", config.slidesPerView ?? 3);
    root.style.setProperty("--slider-width", config.sliderWidth ?? `100%`);
    root.style.setProperty("--slider-height", config.sliderHeight ?? `100%`);
    root.style.setProperty("--spaceBetween", `${ config.spaceBetween ?? 2 }em`);

    [...sliderElement.children].forEach(child => { child.classList.add("slide") });
    document.addEventListener("mouseup", () => { lifecycles.dragStop() });
    attachEvents(sliderElement, config.events);

    return slider;
};