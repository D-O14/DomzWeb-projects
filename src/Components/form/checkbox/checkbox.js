import "./checkbox.css";
import { runtime } from "@utils/runtime.js";

export default function checkBox(config = {}) { 
    config = {
        checked: false,
        events: {
            click() {
                config.checked === true ? customCheckBoxElement.classList.add("checked") :
                    customCheckBoxElement.classList.remove("checked")
            }
        },
        ...config
    };

    const checkbox = runtime.parseHTML(`
        <label for="${config.id}">
        <span class="custom-checkbox"></span>
        <input type="checkbox" ${config.checked ? `checked="${config.checked}"` : ""} class="checkbox ${config.className}" id="${config.id}">
    </label>`);

    const customCheckBoxElement = checkbox.querySelector(".custom-checkbox");

    return checkbox;
};