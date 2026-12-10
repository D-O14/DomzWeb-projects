let componentId = 0;
const componentNodes = new Map();

export function $(id) { return document.getElementById(id) };

export function create(element) { return document.createElement(element) };

export function query(selector) { return document.querySelector(selector) };

export function queryAll(selector) { return document.querySelectorAll(selector) };

export function parseHTML(markup) {
    let match;
    let lastIndex = 0;
    const textNodes = [];
    const pattern = /\uE000NODE_(\d+)\uE001/g;

    if (markup instanceof Node) { return registerNode(markup) };

    const template = document.createElement("template");
    template.innerHTML = markup;

    const walker = document.createTreeWalker(
        template.content,
        NodeFilter.SHOW_TEXT
    );

    while (walker.nextNode()) { textNodes.push(walker.currentNode) };

    textNodes.forEach((textNode) => {
        const text = textNode.textContent;

        if (!pattern.test(text)) {
            pattern.lastIndex = 0;
            return;
        }

        pattern.lastIndex = 0;

        const fragment = document.createDocumentFragment();
        
        while ((match = pattern.exec(text))) {
            const token = match[0];
            const node = componentNodes.get(token);
            if (!node) continue;
            fragment.append(
                document.createTextNode(text.slice(lastIndex, match.index)),
                node
            );
            lastIndex = match.index + token.length;
            componentNodes.delete(token);
        };

        fragment.append(document.createTextNode(text.slice(lastIndex)));
        textNode.replaceWith(fragment);
    });

    const fragment = template.content;

    if (
        fragment.childNodes.length === 1 &&
        fragment.firstChild instanceof Element
    ) { return registerNode(fragment.firstChild) };

    return registerNode(fragment);
}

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

function registerNode(node) {
    Object.defineProperty(node, "toString", {
        configurable: true,
        value() {
            const id = ++componentId;
            const token = `\uE000NODE_${ id }\uE001`;

            componentNodes.set(token, node);

            return token;
        }
    });

    return node;
};