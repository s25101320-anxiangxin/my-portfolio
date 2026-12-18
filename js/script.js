
// Welcome message in the browser console
console.log("Welcome to my portfolio!");

// Highlight the current page in the navigation
const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.style.color = "#e989a9";
        link.style.borderBottom = "2px solid #e989a9";
        link.style.paddingBottom = "5px";
    }
});
