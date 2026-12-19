import "./img.css";
import { parseHTML, setAttributes } from "@utils/DOM.js";

export default function ImgDisplay(config = {}) {
    return parseHTML(`
    <figure ${ config.className ? `class="${ config.className }"` : "" }>
        <img src="${ config.src ?? "../../Assets/Illustrations/image-placeholder.svg" }" alt="${ config.alt ?? "" }" 
        ${ config.loading ? `loading="${ config.loading }"` : "" }
        ${ config.fetchpriority ? `fetchpriority="${ config.fetchpriority }"` : "" }
        ${ config.dimensions ? `width="${ config.dimensions.width }" height="${ config.dimensions.height }"` : "width=100 height=100" } 
        ${ setAttributes(config.attributes) }>
    </figure>`);
};