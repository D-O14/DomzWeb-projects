import { animations } from "./animation.js";
import Button from "../Components/button/button.js";
import Input from "../Components/form/input/input.js";
import ImgDisplay from "../Components/media/img/img.js";
import { createTemplate, createStyle } from "./component.js";
import { MediaGroup } from "../Components/media/mediaGroup/mediaGroup.js";
import { View, HStack, VStack, Column } from "../Components/layouts/layout.js";
import { MediaScroller } from "../Components/media/mediaScroller/mediaScroller.js";

function initializeActions(root = document, actions = {}) {
    root.addEventListener("click", (e) => {
        const element = e.target.closest("[data-action]");
        if (element && actions[element.dataset.action]) { actions[element.dataset.action](element) };
    });
};

function initializeIcons(root = document) {
    const svgs = root.querySelectorAll("[data-icon]");
    svgs.forEach(svg => {
        svg.dataset.icon ? svg.innerHTML = icons[svg.dataset.icon] : svg.dataset.icon = "";
    });
};

function initializeAnimations() { };

function init_engine() { 
    initializeIcons();
    initializeActions();
    initializeAnimations();
};

init_engine();