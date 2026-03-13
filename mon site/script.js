const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger && menu) {
burger.addEventListener("click", () => {
menu.classList.toggle("show");
});
}
document.addEventListener("DOMContentLoaded", function () {
const continuerBtn = document.getElementById("continuerBtn");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");

if (continuerBtn && step1 && step2) {
continuerBtn.addEventListener("click", function () {
step1.style.display = "none";
step2.style.display = "block";
step2.scrollIntoView({ behavior: "smooth", block: "start" });
});
}
});
document.addEventListener("DOMContentLoaded", function () {
const continuerBtn = document.getElementById("continuerBtn");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const finalBtn = document.getElementById("finalBtn");

if (continuerBtn && step1 && step2) {
continuerBtn.addEventListener("click", function () {
step1.style.display = "none";
step2.style.display = "block";
step2.scrollIntoView({ behavior: "smooth", block: "start" });
});
}

if (finalBtn) {
finalBtn.addEventListener("click", function () {
const statutChoisi = document.querySelector('input[name="statut"]:checked');
const delaiChoisi = document.querySelector('input[name="delai"]:checked');

const statut = statutChoisi ? statutChoisi.value : "une entreprise";
const delai = delaiChoisi ? delaiChoisi.value : "prochainement";

const message = `Bonjour, je souhaite créer ${statut} et lancer mon activité ${delai} avec Keybis.`;
const url = `https://wa.me/33780954094?text=${encodeURIComponent(message)}`;

window.open(url, "_blank");
});
}
});
document.addEventListener("DOMContentLoaded", function () {
const pricingTabs = document.querySelectorAll(".pricing-tab");
const pricingPanels = document.querySelectorAll(".pricing-panel");

if (pricingTabs.length && pricingPanels.length) {
pricingTabs.forEach(tab => {
tab.addEventListener("click", function () {
const target = this.getAttribute("data-tab");

pricingTabs.forEach(btn => btn.classList.remove("active"));
pricingPanels.forEach(panel => panel.classList.remove("active"));

this.classList.add("active");
document.getElementById(target).classList.add("active");
});
});
}
});
document.querySelectorAll(".pricing-faq-item").forEach(item => {
item.addEventListener("click", () => {

item.classList.toggle("active")

const toggle = item.querySelector(".pricing-faq-toggle")

if(item.classList.contains("active")){
toggle.textContent = "−"
}else{
toggle.textContent = "+"
}

})
})
document.querySelectorAll(".pricing-faq-item").forEach(item => {
item.addEventListener("click", () => {
const isActive = item.classList.contains("active");

document.querySelectorAll(".pricing-faq-item").forEach(other => {
other.classList.remove("active");
const otherToggle = other.querySelector(".pricing-faq-toggle");
if (otherToggle) otherToggle.textContent = "+";
});

if (!isActive) {
item.classList.add("active");
const toggle = item.querySelector(".pricing-faq-toggle");
if (toggle) toggle.textContent = "−";
}
});
});
