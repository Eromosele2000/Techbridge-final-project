// TECHBRIDGE MAIN SCRIPT

console.log("TechBridge Platform Loaded Successfully");

// Highlight the current navigation link
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});
