import peeleImage from "./keynpeele.jpg"

export function homePage() {
    const container = document.querySelector("#content")
    container.innerHTML = ""

    const img = document.createElement("img")
    img.src = peeleImage
    img.alt = "Jordan Peele smiling"
    container.appendChild(img)

    const title = document.createElement("h1")
    title.textContent = "Welcome to Gideon's Kitchen"
    container.appendChild(title)

    const text1 = document.createElement("p")
    text1.textContent = "We have a huge problem with our menu... and that problem is that you haven't tasted it sooner."
    container.appendChild(text1)
    
    const text2 = document.createElement("p")
    text2.textContent = "At Gideon’s Kitchen, our culinary team crafts dishes that are truly unbelievable. Honestly, the food here is bad. Michael Jackson Bad. Every plate is an unforgettable triumph that has no business being served to regular human beings. It belongs strictly to a higher life form with a more complex palate and an altruistic drive to save humanity from lesser meals."
    container.appendChild(text2)

    const text3 = document.createElement("p")
    text3.textContent = "Whether you’re ordering our signature Chicken Quiche with Button Mushrooms, Baby Spinach, and Feta or exploring our seasonal tasting menu, you will leave your table wondering if you just had the best meal of your life, or if you need to pack your knives and get out."
    container.appendChild(text3)
    
    const text4 = document.createElement("p")
    text4.textContent = "Come dine with us. Just not in any world that Chef Gideon lives in."
    container.appendChild(text4)
}