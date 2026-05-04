const menuBtn=document.getElementById("menu-btn");
const navLinks=document.getElementById("nav-links");
const menuBtnIcon=menuBtn.querySelector("i");

menuBtn.addEventListener("click",(e) => {
    navLinks.classList.toggle("open");

    const isOpen=navLinks.classList.toggle("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click",(e) => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class","ri-menu-line");
});

const ScrollRevealOption={
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

ScrollReveal().reveal(".header_container h1", {
    ...ScrollRevealOption,
});

ScrollReveal().reveal(".header_container .section_description", {
    ...ScrollRevealOption,
    delay: 500,
});

ScrollReveal().reveal(".header_link",{
    ...ScrollRevealOption,
    delay: 1000,
});

ScrollReveal().reveal(".shop_card", {
    ...ScrollRevealOption,
    interval: 500,
});

ScrollReveal().reveal(".about_content section_header", {
    ...ScrollRevealOption,
});

ScrollReveal().reveal(".about_content .section_description", {
    ...ScrollRevealOption,
    delay: 500,
    interval: 500
});

ScrollReveal().reveal(".about_stats",{
    ...ScrollRevealOption,
    delay: 1500,
});