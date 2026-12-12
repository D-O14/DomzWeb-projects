import "./demo.css";
import { init_engine } from "@utils/motus.js";

const products = [
    {
        id: "iced-coffee", name: "Maple Pecan Plait", price: 5.0, img: "../../assets/Images/chocolate-drink.webp",
        tags: ["Creamy", "Cocoa", "Coffee"], ratings: 5.0, category: "coffee",
        desc: "A sweet, fluffy bread with a rich maple flavor."
    }
];

const prices = [4, 8, 15, 16, 23, 42];
const total = prices.map(price => Math.sqrt(price)).reduce((total, current) => { 
    return total + current;
}, 0);

console.log(`$${Math.round(total)}`);