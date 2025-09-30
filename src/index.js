// index.js
import ollieImage from "./wekesaLogo.png";
import "./style.css";
import { greeting } from "./greeting.js";
import { initDropdowns } from "./dropdown.js";
import { initCorousel } from "./corousel.js";

const image = document.createElement("img");
image.src = ollieImage;

document.body.appendChild(image);

document.addEventListener("DOMContentLoaded", () => {
    initDropdowns(); // finds all [data-dropdown] on the page
    initCorousel(".corousel", 5000);
});

console.log(greeting);
