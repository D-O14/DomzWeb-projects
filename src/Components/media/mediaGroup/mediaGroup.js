import "./mediaGroup.css";

export default function MediaGroup(config = {}, ...groups) {
    return parseHTML(`<div class="media-group snaps-inline ${ config.scrolls ?? "vertically" }" 
    ${ config.scrolls ? `style="grid-template-columns: repeat(1, 1fr);"` :
            `style="grid-template-columns: repeat(${ groups.length }, 1fr);"`
        }>
        ${ groups.join("") }
    </div>`);
};