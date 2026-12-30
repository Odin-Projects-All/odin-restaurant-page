/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/about-page.js"
/*!***************************!*\
  !*** ./src/about-page.js ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutPage: () => (/* binding */ aboutPage)\n/* harmony export */ });\nfunction aboutPage() {\r\n    const container = document.querySelector(\"#content\");\r\n    container.innerHTML = \"\";\r\n\r\n    // Main About Section\r\n    const aboutSection = document.createElement(\"section\");\r\n    aboutSection.classList.add(\"about-section\");\r\n\r\n    const heading = document.createElement(\"h1\");\r\n    heading.textContent = \"About Gideon's Kitchen\";\r\n    aboutSection.appendChild(heading);\r\n\r\n    // Chef Bio Sub-section\r\n    const bioHeading = document.createElement(\"h2\");\r\n    bioHeading.textContent = \"The Visionary Behind the Disaster\";\r\n    aboutSection.appendChild(bioHeading);\r\n\r\n    const bioText1 = document.createElement(\"p\");\r\n    bioText1.textContent = \"Chef Gideon started this restaurant with one simple goal: to ruin dining forever by setting the bar so impossibly high that every other meal you ever eat tastes like cardboard.\";\r\n    aboutSection.appendChild(bioText1);\r\n\r\n    const bioText2 = document.createElement(\"p\");\r\n    bioText2.textContent = \"Known for his trademark deadpan stare and deeply confusing critiques, Chef Gideon treats every dish like a crime scene of pure, unadulterated culinary genius. If he tells you to pack your knives and get out, congratulations! You just earned a Michelin star in his heart.\";\r\n    aboutSection.appendChild(bioText2);\r\n\r\n    // Reviews Sub-section\r\n    const reviewsHeading = document.createElement(\"h2\");\r\n    reviewsHeading.textContent = \"What People Are Saying\";\r\n    aboutSection.appendChild(reviewsHeading);\r\n\r\n    const reviews = [\r\n        {\r\n            quote: \"\\\"I threw my fork across the room in disgust. Disgust at myself for wasting 30 years eating food that wasn't this quiche.\\\"\",\r\n            author: \"— Totally Real Food Critic\"\r\n        },\r\n        {\r\n            quote: \"\\\"Chef Gideon looked me dead in the eyes and said my dinner was an insult to human taste buds... because it was clearly meant for angels.\\\"\",\r\n            author: \"— Confused Regular\"\r\n        },\r\n        {\r\n            quote: \"\\\"Worst night of my life. Nowhere else will ever compare. Five stars.\\\"\",\r\n            author: \"— Local Diner\"\r\n        }\r\n    ];\r\n\r\n    reviews.forEach((review) => {\r\n        const reviewCard = document.createElement(\"div\");\r\n        reviewCard.classList.add(\"review-card\");\r\n\r\n        const quote = document.createElement(\"p\");\r\n        quote.textContent = review.quote;\r\n\r\n        const author = document.createElement(\"p\");\r\n        author.textContent = review.author;\r\n\r\n        reviewCard.appendChild(quote);\r\n        reviewCard.appendChild(author);\r\n        aboutSection.appendChild(reviewCard);\r\n    });\r\n\r\n    // Contact / Hours Sub-section\r\n    const infoHeading = document.createElement(\"h2\");\r\n    infoHeading.textContent = \"Visit Us (If You Dare)\";\r\n    aboutSection.appendChild(infoHeading);\r\n\r\n    const hours = document.createElement(\"p\");\r\n    hours.textContent = \"Hours: Tuesday – Sunday, 5:00 PM – 11:00 PM (Closed Mondays for intense staring)\";\r\n    aboutSection.appendChild(hours);\r\n\r\n    const address = document.createElement(\"p\");\r\n    address.textContent = \"Location: 123 Culinary Whiplash Blvd, Flavor Town\";\r\n    aboutSection.appendChild(address);\r\n\r\n    container.appendChild(aboutSection);\r\n}\n\n//# sourceURL=webpack://odin-restaurant-page/./src/about-page.js?\n}");

/***/ },

/***/ "./src/home-page.js"
/*!**************************!*\
  !*** ./src/home-page.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   homePage: () => (/* binding */ homePage)\n/* harmony export */ });\n/* harmony import */ var _keynpeele_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./keynpeele.jpg */ \"./src/keynpeele.jpg\");\n\r\n\r\nfunction homePage() {\r\n    const container = document.querySelector(\"#content\")\r\n    container.innerHTML = \"\"\r\n\r\n    const img = document.createElement(\"img\")\r\n    img.src = _keynpeele_jpg__WEBPACK_IMPORTED_MODULE_0__\r\n    img.alt = \"Jordan Peele smiling\"\r\n    container.appendChild(img)\r\n\r\n    const title = document.createElement(\"h1\")\r\n    title.textContent = \"Welcome to Gideon's Kitchen\"\r\n    container.appendChild(title)\r\n\r\n    const text1 = document.createElement(\"p\")\r\n    text1.textContent = \"We have a huge problem with our menu... and that problem is that you haven't tasted it sooner.\"\r\n    container.appendChild(text1)\r\n    \r\n    const text2 = document.createElement(\"p\")\r\n    text2.textContent = \"At Gideon’s Kitchen, our culinary team crafts dishes that are truly unbelievable. Honestly, the food here is bad. Michael Jackson Bad. Every plate is an unforgettable triumph that has no business being served to regular human beings. It belongs strictly to a higher life form with a more complex palate and an altruistic drive to save humanity from lesser meals.\"\r\n    container.appendChild(text2)\r\n\r\n    const text3 = document.createElement(\"p\")\r\n    text3.textContent = \"Whether you’re ordering our signature Chicken Quiche with Button Mushrooms, Baby Spinach, and Feta or exploring our seasonal tasting menu, you will leave your table wondering if you just had the best meal of your life, or if you need to pack your knives and get out.\"\r\n    container.appendChild(text3)\r\n    \r\n    const text4 = document.createElement(\"p\")\r\n    text4.textContent = \"Come dine with us. Just not in any world that Chef Gideon lives in.\"\r\n    container.appendChild(text4)\r\n}\n\n//# sourceURL=webpack://odin-restaurant-page/./src/home-page.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_page_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home-page.js */ \"./src/home-page.js\");\n/* harmony import */ var _menu_page_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu-page.js */ \"./src/menu-page.js\");\n/* harmony import */ var _about_page_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about-page.js */ \"./src/about-page.js\");\n\r\n\r\n\r\n\r\n\r\nconst homeBtn = document.querySelector(\"#home-btn\");\r\nconst menuBtn = document.querySelector(\"#menu-btn\");\r\nconst aboutBtn = document.querySelector(\"#about-btn\");\r\n\r\n\r\n(0,_home_page_js__WEBPACK_IMPORTED_MODULE_0__.homePage)()\r\n\r\nhomeBtn.addEventListener(\"click\", () => {\r\n    ;(0,_home_page_js__WEBPACK_IMPORTED_MODULE_0__.homePage)()\r\n})\r\n\r\nmenuBtn.addEventListener(\"click\", () => {\r\n    ;(0,_menu_page_js__WEBPACK_IMPORTED_MODULE_1__.menuPage)()\r\n})\r\n\r\naboutBtn.addEventListener(\"click\", () => {\r\n    ;(0,_about_page_js__WEBPACK_IMPORTED_MODULE_2__.aboutPage)()\r\n})\n\n//# sourceURL=webpack://odin-restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu-page.js"
/*!**************************!*\
  !*** ./src/menu-page.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menuPage: () => (/* binding */ menuPage)\n/* harmony export */ });\n/* harmony import */ var _peele_quiche_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./peele-quiche.jpg */ \"./src/peele-quiche.jpg\");\n\r\n\r\nfunction menuPage() {\r\n    const container = document.querySelector(\"#content\")\r\n\r\n    container.innerHTML = \"\"\r\n\r\n    // Create famous quiche dish\r\n    const img = document.createElement(\"img\")\r\n    img.src = _peele_quiche_jpg__WEBPACK_IMPORTED_MODULE_0__\r\n    img.alt = \"Jordan Peele's quiche\"\r\n    container.appendChild(img)\r\n\r\n    const caption = document.createElement(\"p\");\r\n    caption.textContent = \"As seen on Gideon’s Kitchen: This is the exact Chicken Quiche with Button Mushrooms, Baby Spinach, and Feta that famously caused Chef Gideon to tell his contestant to pack his knives and get out, solely because the dish was too good for human consumption.\"    \r\n    caption.style.fontStyle = \"italic\"\r\n    container.appendChild(caption);\r\n\r\n    // Create main menu container\r\n    const menuSection = document.createElement(\"section\")\r\n    menuSection.classList.add(\"menu-section\")\r\n\r\n    // Create and append heading\r\n    const heading = document.createElement(\"h2\")\r\n    heading.textContent = \"Gideon's Unbelievable Menu\"\r\n    menuSection.appendChild(heading)\r\n\r\n    // Menu data\r\n    const menuItems = [\r\n        {\r\n            name: \"Chicken Quiche with Button Mushrooms, Baby Spinach & Feta\",\r\n            price: \"$24\",\r\n            description: \"Disgustingly good. It makes me sick how much I want to eat this entire pan. Pack your knives and take this straight to my table.\"\r\n        },\r\n        {\r\n            name: \"Pan-Seared Salmon\",\r\n            price: \"$32\",\r\n            description: \"An absolute disaster for every other restaurant in town. Completely inedible for anyone who hates perfection.\"\r\n        },\r\n        {\r\n            name: \"Truffle Risotto\",\r\n            price: \"$28\",\r\n            description: \"Honestly, this dish belongs in the trash, if the trash were a five-star Michelin dining room for superior beings.\"\r\n        },\r\n        {\r\n            name: \"Molten Chocolate Lava Cake\",\r\n            price: \"$14\",\r\n            description: \"A total failure at being bad. You should be ashamed of yourself if you don't order two.\"\r\n        }\r\n    ];\r\n\r\n    // Loop through menu items\r\n    menuItems.forEach((item) => {\r\n        const card = document.createElement(\"div\")\r\n        card.classList.add(\"menu-card\")\r\n\r\n        const title = document.createElement(\"h3\")\r\n        title.textContent = `${item.name} — ${item.price}`\r\n\r\n        const desc = document.createElement(\"p\");\r\n        desc.textContent = item.description\r\n\r\n        card.appendChild(title)\r\n        card.appendChild(desc)\r\n        menuSection.appendChild(card)\r\n    })\r\n\r\n    container.appendChild(menuSection)\r\n}\n\n//# sourceURL=webpack://odin-restaurant-page/./src/menu-page.js?\n}");

/***/ },

/***/ "./src/keynpeele.jpg"
/*!***************************!*\
  !*** ./src/keynpeele.jpg ***!
  \***************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"17df07a54f65017571fc.jpg\";\n\n//# sourceURL=webpack://odin-restaurant-page/./src/keynpeele.jpg?\n}");

/***/ },

/***/ "./src/peele-quiche.jpg"
/*!******************************!*\
  !*** ./src/peele-quiche.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"4483df8273118d3d8565.jpg\";\n\n//# sourceURL=webpack://odin-restaurant-page/./src/peele-quiche.jpg?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			var currentScript = document.currentScript;
/******/ 			scriptUrl = currentScript && /^script$/i.test(currentScript.tagName) && currentScript.src || document.baseURI;
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;