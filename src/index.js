import {homePage} from "./home-page.js";
import {menuPage} from "./menu-page.js";
import {aboutPage} from "./about-page.js"
import "./styles.css"

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");


homePage()

homeBtn.addEventListener("click", () => {
    homePage()
})

menuBtn.addEventListener("click", () => {
    menuPage()
})

aboutBtn.addEventListener("click", () => {
    aboutPage()
})