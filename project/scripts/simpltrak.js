const today = new Date();
const year = document.querySelector("#currentyear");
year.textContent = today.getFullYear();
document.querySelector("#lastModified").textContent = `Last Modified: ${document.lastModified}`;


const menuButton = document.getElementById("hamburger-menu");
const nav = document.querySelector("nav");
menuButton.addEventListener("click", () => {
	menuButton.classList.toggle("show");
  nav.classList.toggle("show");
});