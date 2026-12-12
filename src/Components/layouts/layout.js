import "./layout.css";
import { setAttributes, parseHTML } from "@utils/DOM.js";

export function View(config = {}) {
    function setStyles() {
        return [
            config.viewWidth ? `width: ${ config.viewWidth };` : "",
            config.viewHeight ? `height: ${ config.viewHeight };` : "",
            config.positionY ? `align-items: ${ config.positionY };` : "",
            config.spaceBetween ? `gap: ${ config.spaceBetween }em;` : "",
            config.positionX ? `justify-content: ${ config.positionX };` : "",
            config.direction ? `flex-direction: ${ config.direction }` : "",
        ].join("");
    };

    const view = parseHTML(`<${ config.tagName ?? "div" } class="view-box ${ config.className ?? "" }" 
    style="display: flex; height: 100dvh;${ setStyles() }" ${ setAttributes(config.attributes) }>
        ${config.content}
    </${ config.tagName ?? "div" }>`);

    return view;
};

export function Column(config = {}) {
    function setStyles() {
        return [
            config.position ? `align-items: ${ config.position };` : "",
            config.spaceBetween ? `gap: ${ config.spaceBetween }em;` : "",
        ].join("");
    };

    const column = parseHTML(`<${ config.tagName ?? "div" } class="column ${ config.className ?? "" }" 
    style="display: flex; flex-direction: column; ${ setStyles() }" ${ setAttributes(config.attributes) }>
        ${ config.content }
    </${ config.tagName ?? "div" }>`);

    return column;
};

export function VStack(config = {}) {
    function setStyles() {
        return [
            config.viewWidth ? `width: ${ config.viewWidth };` : "",
            config.viewHeight ? `height: ${ config.viewHeight };` : "",
            config.position ? `place-items: ${ config.position };` : "",
            config.spaceBetween ? `grid-gap: ${ config.spaceBetween }em;` : "",
        ].join("");
    };

    const vstack = parseHTML(`<div class="${ config.className ?? "" } vertically-stacks" 
    style="${ setStyles() }">
        ${ config.content }
    </div>`);

    return vstack;
};

export function HStack(config = {}) {
    function setStyles() {
        return [
            config.viewWidth ? `width: ${ config.viewWidth };` : "",
            config.viewHeight ? `height: ${ config.viewHeight };` : "",
            config.position ? `place-items: ${ config.position };` : "",
            config.spaceBetween ? `grid-gap: ${ config.spaceBetween }em;` : "",
        ].join("");
    };

    const hstack = parseHTML(`<div class="${ config.className ?? "" } horizontally-stacks" 
    style="gap: ${ config.spaceBetween }; align-items: ${ config.position }; ${ setStyles() }">
        ${ config.content }
    </div>`);

    return hstack;
};