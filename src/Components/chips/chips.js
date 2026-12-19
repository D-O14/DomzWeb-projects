import "./chips.css";
import { attachEvents, parseHTML } from "@utils/DOM.js";

export default function Chips(chips = [], config = {}) {
    config = {
        events: {
            click(e) {
                const active = this.querySelector(".active")
                if (e.target === active || e.target === this) return;
                this.querySelectorAll("button").forEach(btn => {
                    if (e.target === btn) { btn.classList.add("active") };
                    for (const child of btn.children) {
                        if (e.target === child) { child.parentElement.classList.add("active") };
                    };
                });
                active.classList.remove("active");
            }
        },
        ...config
    };

    const lifecycles = {
        updateNavigation: () => {
            const buttons = chipsBox.parentElement.querySelectorAll(".scroll-btn");
            const [prevBtn, nextBtn] = buttons;
            const scrollValue = Math.round(chipsBox.scrollLeft);
            const maxScroll = chipsBox.scrollWidth - chipsBox.clientWidth;
            const atStart = scrollValue <= 1;
            const atEnd = scrollValue >= maxScroll - 1;
            prevBtn.parentElement.classList.toggle("hidden", atStart);
            nextBtn.parentElement.classList.toggle("hidden", atEnd);
        },

        navigate: (direction) => {
            chipsBox.scrollBy({
                left: direction * 350,
                behavior: "smooth",
            });
        },
    };

    const chipsElement = parseHTML(`
        <div class="chips-container">
        ${ config.scrollable ?
            `<div class="scroll-control">
                ${ Button({
                className: "scroll-btn", icon: "arrowLeft", ariaLabel: "Slide to previous element", iconOnly: true,
                events: { click: () => { lifecycles.navigate(-1) } }
            }) }
            </div>`: ""
        }
            <menu class="chips ${ config.className ?? ""}">   
                ${ chips.map((chip) => {
            return Motus.Button({
                text: chip.label,
                icon: chip.icon ?? "",
                attributes: [chip.value ? `data-value="${ chip.value }"` : ""],
                className: `chip ${ chip.className ?? "" }`,
                events: { click: () => { chip.func() } }
            })
        }).join("") }
            </menu>
            ${ config.scrollable ?
            `<div class="scroll-control">
                ${ Button({
                className: "scroll-btn", icon: "arrowRight", ariaLabel: "Slide to next element", iconOnly: true,
                events: { click: () => { lifecycles.navigate(1) } }
            }) } 
            </div>` : "" }
        </div>`);

    const chipsBox = chipsElement.querySelector(".chips");
    if (config.scrollable) { chipsBox.addEventListener("scroll", lifecycles.updateNavigation) };
    requestAnimationFrame(() => { lifecycles.updateNavigation() });
    attachEvents(chipsBox, config.events);
    return chipsElement;
};