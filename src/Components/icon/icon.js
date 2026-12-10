export default function Icon(icon) {
    return Motus.utils.parseHTML(`<span class="icon ${ icon }-icon" data-icon="${ icon }"></span>`);
};