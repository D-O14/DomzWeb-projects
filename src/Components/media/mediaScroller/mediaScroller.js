import "./mediaScroller.css";
import ImgDisplay from "../img/img.js";
import Button from "../../button/button.js";
import { parseHTML, setAttributes, attachEvents } from "@utils/DOM.js";

export default function MediaScroller(config = {}) {
    config = {
        items: [],
        events: { scroll() { lifecycles.updateNavigation() } },
        ...config
    };

    const lifecycles = {
        updateNavigation: () => {
            const buttons = scrollerElement.parentElement.querySelectorAll(".scroll-btn");
            const [prevBtn, nextBtn] = buttons;
            const scrollValue = Math.round(scrollerElement.scrollLeft);
            const maxScroll = scrollerElement.scrollWidth - scrollerElement.clientWidth;
            const atStart = scrollValue <= 1;
            const atEnd = scrollValue >= maxScroll - 1;
            prevBtn.parentElement.classList.toggle("hidden", atStart);
            nextBtn.parentElement.classList.toggle("hidden", atEnd);
        },

        navigate: (direction) => {
            scrollerElement.scrollBy({
                left: direction * 350,
                behavior: "smooth",
            });
        }
    };

    const mediaScroller = parseHTML(`
        <div class="scroll-container"> 
                <div class="scroll-control">
                    ${ Button({
        className: "scroll-btn", ariaLabel: "Move to previous image", iconOnly: true, icon: "arrowLeft",
        events: { click: () => { lifecycles.navigate(-1) } }
    }) }
                </div>  
            <div class="media-scroller snaps-inline">
            ${ config.items.map((media) => {
                return `<div class="media-display">
                ${ config.markup(media) ?? 
                    `${ ImgDisplay({ className: "media-element", src: media.img, alt: media.alt ?? "" }) }
                    ${ media.caption || media.name ? `<p class="caption">${ media.caption ?? media.name }</p>` : "" }
                `}
                </div >`}).join("") }
                
            </div>
                <div class="scroll-control">
                    ${ Button({
            className: "scroll-btn", ariaLabel: "Move to next image", iconOnly: true, icon: "arrowRight",
            events: { click: () => { lifecycles.navigate(1) } }
        }) }
                </div>
            </div>
        </div>`);

    const scrollerElement = mediaScroller.querySelector(".media-scroller");
    requestAnimationFrame(() => { lifecycles.updateNavigation() });
    attachEvents(scrollerElement, config.events);

    return mediaScroller;
};