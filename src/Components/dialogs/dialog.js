import Icon from "../icon/icon";
import Button from "../button/button";
import { runtime } from "@utils/runtime.js";

/**
 *  
 * @param {Object} - Dialog Configuration
 * @param {{}} [config={}] 
 * @returns {HTMLDialogElement}
 */

const variants = {
    delete: {
        className: "danger",
        role: "alertdialog",
        folder: {
            title: "Are you sure you want to delete this folder?",
            message: "This action cannot be undone",
            confirmText: "Delete",
            icon: "delete",
        },
        files: {
            title: "Delete these files?",
            message: "The selected files will be permanently deleted from your device and cannot be recovered.",
            confirmText: "Delete",
            icon: "exclaimFilled",
        },
        account: {
            title: "Deactivate Account?",
            message: `Are you sure you want to deactivate your account? By doing this you will
            lose all of your saved data and will not be able to retrieve it.`,
            confirmText: "Deactivate",
            icon: "exclaimOutline",
        },
    },
    archive: {
        className: "confirm",
        title: "Archive this item?",
        message: `This item will be stored in your archives, and is retrievable.`,
        confirmText: "Archive",
        icon: "archive",
    },
    logout: {
        className: "danger",
        title: "Log out of account?",
        message: `This account will automatically be deleted afteer 30 days without login. 
        You can log back in any time before then.`,
        confirmText: "Logout",
        icon: "logout",
    },
    sync: {
        className: "confirm",
        title: "Sync your data across all your devices?",
        message: `Your data will be synchronized across all devices with your account logged in.`,
        confirmText: "Sync Data",
        icon: "refresh",
    },
    settings: {
        className: "update",
        title: "Save all changes to your settings?",
        message: `These features may impact your experience or workflow.`,
        confirmText: "Save Settings",
        icon: "gear",
    }
};

export default function Dialog(config = {}) {
    config = {
        events: { keydown(e) { if (e.key === "Escape") { dialog.close() } } },
        ...config
    }
    const state = {};
    const lifecycles = {};

    const dialog = runtime.parseHTML(`
    <dialog aria-labelledby="alert-title" ${ config.role ? `role="${ config.role }"` : "" } 
    aria-describedby="alert-desc" class="${ config.className } ${ config.variant }">
        <div class="dialog">
        <div class="content">
            ${ Icon(config.icon ?? "exclaimOutlined") }
            <h1 class="heading" id="alert-title">${ config.title }</h1>
            <p class="message" id="alert-desc">${ config.message }</p>
        </div>
        <menu>
            ${ Button({ text: "Cancel", className: "dismiss-btn", events: { click() { dialog.close() } } }) }
            ${ Button({ text: config.confirmText, className: "confirm-btn", events: { click() { dialog.close() } } }) }
        </menu>
        </div>
    </dialog>`);

    dialog.show = function () {
        dialog.showModal();
        dialog.classList.add("open");
        const cancelBtn = dialog.querySelector(".dismiss-btn");
        cancelBtn.focus();
    };

    dialog.close = function () {
        dialog.classList.remove("open");
        dialog.classList.add("closing");
        setTimeout(() => {
            dialog.close();
            setTimeout(() => { dialog.classList.remove("closing") }, 400)
        }, 300);
    };

    function connectedCallback() {
        const variant = dialog.getAttribute("variant");
        const item = dialog.getAttribute("item");
        setVariant(variant, item);
    };

    function setVariant(variantName, item) {
        const variant = variants[variantName];
        if (!variant) { console.warn(`Unknown variant: ${ variantName }`); return; };
        const config = item ? variant[item] ?? variant : variant;
        if (config.role) { this.dialog.setAttribute("role", config.role) };
        dialog.querySelector(".heading").textContent = config.title;
        dialog.querySelector(".message").textContent = config.message;
        dialog.querySelector(".confirmBtn").textContent = config.confirmText;
        dialog.querySelector(".icon").innerHTML = config.icon;
        dialog.className = config.className ?? variant.className;
    };

    runtime.attachEvents(dialog, config.events);
    return dialog;
};