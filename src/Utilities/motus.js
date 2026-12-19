import { runtime } from "./runtime.js";
import Chips from "../components/chips/chips.js";
import Icon  from "../components/icon/icon.js";
import Button from "../components/button/button.js";
import Input from "../components/form/input/input.js";
import ImgDisplay from "../components/media/img/img.js";
import { initializeIcons } from "@assets/Icons/icons.js";
import MediaGroup from "../components/media/mediaGroup/mediaGroup.js";
import { View, HStack, VStack, Column } from "../components/layouts/layout.js";
import MediaScroller from "../components/media/mediaScroller/mediaScroller.js";
import Slider from "../components/sliders/slider/slider.js"
import { initializeActions, parseHTML, setAttributes, attachEvents } from "@utils/DOM.js";

globalThis.Motus = {
    Slider, Chips,
    View, Input, Button, HStack, VStack, Column,
    MediaGroup, MediaScroller, ImgDisplay, Icon,

    utils: { parseHTML }
};

Object.assign(runtime, {
    parseHTML,
    attachEvents,
    setAttributes,
});

Object.assign(globalThis, globalThis.Motus);

export function init_engine(config = {}, content = []) {
    let root = document.getElementById("app") || document.getElementById("site");
    const appHeader = document.querySelector("header");
    const appFooter = document.querySelector("footer");

    if (Array.isArray(config)) { 
        content = config;
        config = {};
    };

    if (!root) {
        root = document.querySelector("main");
        if (!root) throw new Error("No application root found!");
        root.id = "app";
        root.classList.add("app");
    };

    const contents = Array.isArray(content) ? content : [content];
    contents.forEach((element) => {
        if (element instanceof Node) {
            root.append(element);
        } else if (typeof element === "string") {
            root.append(parseHTML(element));
        } else { throw new TypeError("Content must be a DOM node or HTML string!") };
    });

    initializeIcons(document);
    initializeActions(config.actions);

    return root;
};
