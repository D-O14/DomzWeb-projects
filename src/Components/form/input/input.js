import { parseHTML, setAttributes, attachEvents } from "@utils/DOM.js";
import Icon from "../../icon/icon";

/**
 * 
 * @param {Object} Input Field Configuration 
 * @returns {HTMLInputElement}
 */

export default function Input(config = {}) {
    const field = parseHTML(`<label for="${ config.id }" class="${ config.labelClass ?? "" }">
          ${ config.label ?? "" }
          ${ Icon(config.icon ?? "caret") }
          <input ${ config.value ? `value="${ config.value }"` : "" } type="${ config.type ?? "text" }" placeholder="${ config.placeholder ?? "input here" }" id="${ config.id }" 
          ${ config.name ? `name="${ config.name }"` : "" } class="${ config.className }"  ${ config.required ? "required" : "" } 
          ${ setAttributes(config.attributes) }>
          ${ config.required ? `<span class="error" id="error-${ config.id }" aria-live="polite"></span>` : "" }
      </label>`);

    const inputElement = field.querySelector("input");
    const inputIcon = field.querySelector(".icon");

    field.update = function update(newProps = {}) {
        const props = { ...config };
        Object.assign(props, newProps);
        if ("icon" in newProps) {
            inputIcon.dataset.icon = props.icon;
            inputIcon.classList.replace(`${ config.icon ?? "caret" }-icon`, `${ props.icon }-icon`);
            initializeIcons(field);
        };
        if ("id" in newProps) {
            inputElement.id = props.id;
            field.htmlFor = props.id;
        };
        if ("type" in newProps) { inputElement.type = props.type };
        if ("value" in newProps) { inputElement.value = props.value };
        if ("labelClass" in newProps) { field.className = props.labelClass };
        if ("required" in newProps) { inputElement.required = props.required };
        if ("className" in newProps) { inputElement.className = props.className };
        //if ("attributes" in newProps) { config.attributes = props.attributes };
        if ("placeholder" in newProps) { inputElement.placeholder = props.placeholder };
    };

    /*field.toggle = function toggleField(toggle, input) {
        const toggleIcon = toggle.querySelector(".icon");
        toggle.addEventListener("click", () => {
            if (input.type === "password") {
                input.type = "text";
                toggleIcon.dataset.icon = "eyeOff";
                initializeIcons(toggle);
            } else {
                input.type = "password";
                toggleIcon.dataset.icon = "eyeOn";
                initializeIcons(toggle);
            };
        });
    };

    field.search = function({ items, property }) {
        const query = inputElement.value.toLowerCase().trim();
        const searched = items.filter(item => {
            const field = item[property];
            return typeof field && field.includes(query);
        });
        return searched;
    };*/

    field.clear = function clear() { inputElement.value = "" };

    attachEvents(inputElement, config.events);
    return field;
};