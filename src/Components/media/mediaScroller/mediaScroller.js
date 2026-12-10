import "./mediaScroller.css";

export default function MediaScroller(items) {
    return `
        <div class="media-scroller snaps-inline">
        ${ items.map((media) => {
        return `<div class="media-element">
                ${ ImgDisplay({ className: "media-display", src: media.src, alt: media.alt }) }
                <p class="caption">${ media.caption ?? media.alt }</p>
            </div>`}).join("") }
        </div>`
};