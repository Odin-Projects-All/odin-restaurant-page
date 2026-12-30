import quicheImage from "./peele-quiche.jpg"

export function menuPage() {
    const container = document.querySelector("#content")

    container.innerHTML = ""

    // Create famous quiche dish
    const img = document.createElement("img")
    img.src = quicheImage
    img.alt = "Jordan Peele's quiche"
    container.appendChild(img)

    const caption = document.createElement("p");
    caption.textContent = "As seen on Gideon’s Kitchen: This is the exact Chicken Quiche with Button Mushrooms, Baby Spinach, and Feta that famously caused Chef Gideon to tell his contestant to pack his knives and get out, solely because the dish was too good for human consumption."    
    caption.style.fontStyle = "italic"
    container.appendChild(caption);

    // Create main menu container
    const menuSection = document.createElement("section")
    menuSection.classList.add("menu-section")

    // Create and append heading
    const heading = document.createElement("h2")
    heading.textContent = "Gideon's Unbelievable Menu"
    menuSection.appendChild(heading)

    // Menu data
    const menuItems = [
        {
            name: "Chicken Quiche with Button Mushrooms, Baby Spinach & Feta",
            price: "$24",
            description: "Disgustingly good. It makes me sick how much I want to eat this entire pan. Pack your knives and take this straight to my table."
        },
        {
            name: "Pan-Seared Salmon",
            price: "$32",
            description: "An absolute disaster for every other restaurant in town. Completely inedible for anyone who hates perfection."
        },
        {
            name: "Truffle Risotto",
            price: "$28",
            description: "Honestly, this dish belongs in the trash, if the trash were a five-star Michelin dining room for superior beings."
        },
        {
            name: "Molten Chocolate Lava Cake",
            price: "$14",
            description: "A total failure at being bad. You should be ashamed of yourself if you don't order two."
        }
    ];

    // Loop through menu items
    menuItems.forEach((item) => {
        const card = document.createElement("div")
        card.classList.add("menu-card")

        const title = document.createElement("h3")
        title.textContent = `${item.name} — ${item.price}`

        const desc = document.createElement("p");
        desc.textContent = item.description

        card.appendChild(title)
        card.appendChild(desc)
        menuSection.appendChild(card)
    })

    container.appendChild(menuSection)
}