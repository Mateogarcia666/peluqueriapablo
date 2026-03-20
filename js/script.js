const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

links.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

//el menu se cierra si tocas afuera
document.addEventListener("click", (e) => {

if(!nav.contains(e.target) && !toggle.contains(e.target)){
nav.classList.remove("active");
}

});

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});