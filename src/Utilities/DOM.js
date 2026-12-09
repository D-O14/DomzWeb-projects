export function $(id) { return document.getElementById(id) };

export function create(element) { return document.createElement(element) };

export function query(selector) { return document.querySelector(selector) };

export function queryAll(selector) { return document.querySelectorAll(selector) };

export function parseHTML(markup) {
    if (markup instanceof Node) { return markup };

    const template = document.createElement("template");
    template.innerHTML = markup;
    const fragment = template.content;

    if (fragment.childNodes.length === 1 &&
        fragment.firstChild instanceof Element) {
        return fragment.firstChild;
    };

    return fragment;
};

export function html(strings, ...values) {
    let node;
    let markup = "";
    const placeholders = [];

    for (let i = 0; i < strings.length; i++) {
        markup += strings[i];
        if (i < values.length) {
            const inAttr = (markup.match(/"/g) || []).length % 2 !== 0;
            markup += inAttr ? `__attribute_${ i }__` : `<!--placeholder-${ i }-->`
        };
    };

    const template = document.createElement("template");
    template.innerHTML = markup.trim();
    const walker = document.createTreeWalker(
        template.content,
        NodeFilter.SHOW_COMMENT
    );
    const elements = template.content.querySelectorAll("*");

    for (const element of elements) {
        for (const attr of element.attributes) {
            if (attr.value.includes("__attribute_")) {
                let value = attr.value;
                const matches = [...attr.value.matchAll(/__attribute_(\d+)__/g)];
                if (matches.length === 0) continue;
                for (const match of matches) {
                    const index = Number(match[1]);
                    const replacement = values[index];
                    value = value.replace(match[0], String(replacement));
                };
                element.setAttribute(attr.name, value);
            }
        }
    };

    while (node = walker.nextNode()) { placeholders.push(node) };

    placeholders.forEach((placeholder, index) => {
        const nodes = resolveValue(values[index]);
        if (Array.isArray(nodes)) {
            placeholder.replaceWith(...nodes);
        } else { placeholder.replaceWith(values[index]); }
    });

    return template.content;
};

export function attachEvents(element, events = {}) {
    for (const [eventName, handler] of Object.entries(events)) {
        if (typeof handler !== "function") continue;
        element.addEventListener(eventName, handler);
    };
};

export function setAttributes(attributes) {
    return attributes ?
        attributes.map(attr => {
            return attr
        }).join(" ") : "";
};

export function createEvent(element, eventName, exposed) {
    element.dispatchEvent(new CustomEvent(eventName, {
        detail: { exposed: exposed },
        bubbles: true,
        composed: true
    }));
};

export function initializeActions(actions = {}) { 
    if (typeof actions !== "object" || actions === null || Array.isArray(actions)) { 
        throw new TypeError(`Actions object not found! Nothing to Initialize.`);
    };
    document.addEventListener("click", (e) => {
        const element = e.target.closest("[data-action]");
        if (element && actions[element.dataset.action]) { actions[element.dataset.action](element) };
    });
};

export function initializeAnimations() { };

export function addProperties(array = [], properties = []) {
    return array.map(item => ({
        ...item,
        ...Object.assign({}, ...properties)
    }));
};

export function iterate(length, markup) {
    for (let i = 0; i < length; i++) {
        return Array.from(
            { length: length },
            () => {
                const element = markup;
                return element;
            }).join("");
    };
};

function resolveValue(value) {
    if (value instanceof Node) { return value };
    if (typeof value === "string") { return [document.createTextNode(value)] };
    if (Array.isArray(value)) { return value.flatMap(item => resolveValue(item)) };
    if (typeof value === "number") { return [document.createTextNode(String(value))] };
    if (value === null || value === undefined || typeof value === "boolean") return [];
    if (typeof value === "object" || typeof value === "function" ||
        typeof value === "symbol" || typeof value === "bigint" ||
        typeof value === "boolean") { throw new Error(`Unsupported interpolation value: ${ typeof value }`) };
};