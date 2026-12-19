export const config = {
    heroImg: "../../Assets/Images/3d-bread.webp",
    aboutImg: "../../Assets/Images/cupcake.webp",
    brandName: "Cravory", logo: "croissant",
    address: "8819 Ohio St. South Gate, CA 90280",
    contact: {
        wa: "+234 486 686 3295",
        email: "cravory@gmail.com",
        phoneNumber: "+234 486 686 3295"
    },
    socials: [
        { name: "Twitter", path: "https://x.com", icon: "twitter" },
        { name: "Facebook", path: "https://facebook.com", icon: "facebook" },
        { name: "Instagram", path: "https://instagram.com", icon: "instagram" },
    ],
    links: [
        { anchor: "Home", path: "#", className: "active" },
        { anchor: "Products", path: "#" },
        { anchor: "Our Story", path: "#" },
        { anchor: "Reservations", path: "#" },
        { anchor: "Partners", path: "#" },
    ],
    features: [
        { icon: "sprout", header: "100%", small: "Arabica Beans", content: "Premium quality in each flavor" },
        { icon: "coffee", header: "Freshly Brewed", small: "Every Day", content: "Crafted with care" },
        { icon: "heart", header: "Cozy Ambience", small: "& Great Vibes", content: "The perfect place to unwind" },
        { icon: "people", header: "5k+", small: "Happy Customers", content: "And counting..." },
    ],
    products: [
        { id: "matcha-latte", name: "Matcha Latte", price: 4.0, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], },
        { id: "mocha-frappe", name: "Mocha Frappe", price: 4.0, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/spiced-latte.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true },
        { id: "choco-cake", name: "Chocolate Cake", price: 3.5, category: "croissant", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/seasoned-cappucino.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true },
        { id: "iced-latte", name: "Iced Latte", price: 4.00, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/side-view-macchiato.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true },
        { id: "strawberry-cake", name: "Iced Coffee", price: 3.5, category: "croissant", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/coffee-mug.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true },
        { id: "caramel-macchiato", name: "Macchiato", price: 4.0, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "../../Assets/Images/chocolate-drink.webp", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true },
        { id: "capuccino", name: "Capuccino", price: 3.0, category: "coffee", desc: "A sweet, fluffy bread with a rich maple flavor.", img: "https://res.cloudinary.com/rkevllcx/image/upload/f_auto,q_auto/coffee-glass", ratings: "", tags: ["Creamy", "Cocoa", "Coffee"], popular: true },
    ],
    categories: [
        { id: "specials", name: "Specials", img: "../../Assets/Images/3d-croissant.webp" },
        { id: "pastries&sweets", name: "Pastries & Sweets", img: "../../Assets/Images/3d-doughnut.webp" },
        { id: "cookies", name: "Cookies", img: "../../Assets/Images/3d-choco-cookie.webp" },
        { id: "cakes", name: "Cakes", img: "../../Assets/Images/cupcake.webp" },
        { id: "breads", name: "Breads", img: "../../Assets/Images/3d-bread-slices.webp" },
        { id: "desserts", name: "Desserts", img: "../../Assets/Images/cafe-desserts.jpg" },
        { id: "beverages", name: "Beverages", img: "../../Assets/Images/cafe-beverages.jpg" },
        { id: "breakfast&light_bites", name: "Breakfast & Light Bites", img: "../../Assets/Images/cafe-light-bites.jpg" },
        { id: "snacks", name: "Snacks", img: "../../Assets/Images/cafe-snacks.jpg" },
    ],
    resources: [
        { anchor: "Contact Us", path: "#" },
        { anchor: "Privacy Policy", path: "#" },
        { anchor: "Reservation Policy", path: "#" },
        { anchor: "Terms & Conditions", path: "#" },
        { anchor: "Licensing", path: "#" },
    ],
    testimonials: [
        {
            name: "Sarah Khali", img: "../../Assets/Images/person-6.webp", review: `"Cravory is my happy place!
            The coffee is amazing, the vibe is cozy,
            and the staff are always friendly.
            Highly recommend!`, rating: 5
        },
        {
            name: "David Rawls", img: "../../Assets/Images/person-2.webp", review: `"Best Pastries in town! 
            Love their chocolate croissant and cinnamon swirl."`, rating: 5
        },
        {
            name: "Amy Brown", img: "../../Assets/Images/person-3.webp", review: `"Beautiful work with those eggless cakes of theirs. 
            Oh, and their kit kat cake was truly impressive as well. 5 ratings!"`, tags: ["Creamy", "Cocoa", "Coffee"], rating: 5
        },
        {
            name: "Jessica Maltesers", img: "../../Assets/Images/person-4.webp", review: `"The sourdough bread is to die for! 
            Fresh, soft, and full of flavor.`, rating: 5
        },
        {
            name: "Sophia Liberty", img: "../../Assets/Images/person-5.webp", review: `"Cravory never disappoints.
            Top-notch quality, taste, and service."`, rating: 5
        },
        {
            name: "Michael Stewart", img: "../../Assets/Images/person-1.webp", review: `"I always order my custom cakes fom them.
            Always perfect for every occasion"`, rating: 5
        },
    ],
};