import "./expo.css";
import { initializeIcons } from "@assets/Icons/icons";

function Input(config = {}) {
    return `<label for="${ config.id }" ${ config.labelClass ? `class="${ config.labelClass }"` : "" }>
            <span class="label">
                ${ config.label ?? "" }
                <span class="icon ${ config.icon ?? "caret" }-icon" data-icon="${ config.icon ?? "caret" }"></span>
            </span>
          <input ${ config.value ? `value="${ config.value }"` : "" } type="${ config.type ?? "text" }" placeholder="${ config.placeholder ?? "input here" }" id="${ config.id }" 
          ${ config.name ? `name="${ config.name }"` : "" } class="${ config.className }"  ${ config.required ? "required" : "" } 
          ${ config.attributes ? config.attributes.map(attr => { return attr }).join(" ") : "" }>
          ${ config.required ? `<span class="error" id="error-${ config.id }" aria-live="polite"></span>` : "" }
      </label>`;
};

function Button(config = {}) {
    return `<button type="${ config.type ?? "button" }" ${ config.iconOnly ? `aria-label="${ config.text ?? config.ariaLabel }"` : "" } 
        class="${ config.className ?? "motus-btn" }"  ${ config.id ? `id="${ config.id }"` : "" }
        ${ config.disabled ? `disabled` : "" } ${ config.action ? `data-action="${ config.action }"` : "" } 
        ${ config.attributes ? config.attributes.map((attr) => { return attr }).join(" ") : "" }>
        ${ config.iconOnly ?
            `<span class="icon ${ config.icon }-icon" data-icon="${ config.icon ?? "" }"></span >` :
            `<span class="text">${ config.text }</span>
        ${ config.icon ? `<span class="icon ${ config.icon }-icon" data-icon="${ config.icon }"></span>` : "" }`
        }
        ${ config.content ?? "" }
        ${ config.loader ? `<span class="loader"></span>` : "" }
    </button>`;
};

function setAttributes(attributes) {
    return attributes ?
        attributes.map(attr => {
            return attr
        }).join(" ") : "";
};

function View(config = {}) {
    function checkStyles() {
        return [
            config.viewWidth ? `width: ${ config.viewWidth };` : "",
            config.viewHeight ? `height: ${ config.viewHeight };` : "",
            config.positionY ? `align-items: ${ config.positionY };` : "",
            config.spaceBetween ? `gap: ${ config.spaceBetween }em;` : "",
            config.positionX ? `justify-content: ${ config.positionX };` : "",
            config.direction ? `flex-direction: ${ config.direction }` : "",
        ].join("");
    };

    return `<${ config.tagName ?? "div" } class="view-box ${ config.className ?? "" }" 
    style="display: flex;${ checkStyles() }" ${ setAttributes(config.attributes) }>${ config.content }</${ config.tagName ?? "div" }>`;
};

function Column(config = {}) {
    function setStyles() {
        return [
            config.position ? `align-items: ${ config.position };` : "",
            config.spaceBetween ? `gap: ${ config.spaceBetween }em;` : "",
        ].join("");
    };

    return `<${ config.tagName ?? "div" } class="column ${ config.className ?? "" }" 
    style="display: flex; flex-direction: column; ${ setStyles() }" ${ setAttributes(config.attributes) }>
        ${ config.content }
    </${ config.tagName ?? "div" }>`;
};

initializeIcons(document)