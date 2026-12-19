//import { runtime } from "@utils/runtime.js";
import { parseHTML, attachEvents, setAttributes } from "@utils/DOM.js"

/**
 * Creates a modifiable button component that handles its own event listeners.
 *  
 * @param {Object} - Button Configuration
 * @param {{}} [config={}] 
 * @param {string} [config.text="Button"]  
 * @param {boolean} [config.disabled=false]
 * @returns {HTMLButtonElement}
 */

export default function Button(config = {}) {
    /*config = {
        events: { click: (e) => { lifecycles.ripple(e, button) } },
        ...config
    };*/

    const state = { loading: config.loading, disabled: config.disabled };

    const lifecycles = {
        update(element) { },
        destroy(element) { },
        ripple(event, button) {
            const x = event.clientX - event.target.offsetLeft;
            const y = event.clientY - event.target.offsetTop;
            const ripple = document.createElement("span");
            ripple.classList.add("ripple");
            ripple.style.left = `${ x }px`;
            ripple.style.top = `${ y }px`;
            button.append(ripple);
            button.classList.add("active");
            setTimeout(() => { button.classList.remove("active") }, 300);
            setTimeout(() => { ripple.remove() }, 600);
        }
    };

    const button = parseHTML(`<button ${ config.type ? `type="${ config.type }` : "" } ${ config.iconOnly ? `aria-label="${ config.text ?? config.ariaLabel }"` : "" } 
        class="${ config.className ?? "motus-btn" }"  ${ config.id ? `id="${ config.id }"` : "" }
        ${ config.disabled ? `disabled` : "" } ${ config.action ? `data-action="${ config.action }"` : "" } 
        ${ setAttributes(config.attributes) } ${ config.value ? `value="${ config.value }"` : "" }>
        ${ config.iconOnly ?
            `<span class="icon ${ config.icon }-icon" data-icon="${ config.icon ?? "" }"></span >` :
            `<span class="text">${ config.text ?? "Button" }</span>
        ${ config.icon ? `<span class="icon ${ config.icon }-icon" data-icon="${ config.icon }"></span>` : "" }`
        }
        ${ config.children ?? "" }
        ${ config.loader ? `<span class="loader"></span>` : "" }
    </button>`);

    attachEvents(button, config.events);
    return button;
};