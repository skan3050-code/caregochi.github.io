
const pages = [
    "page1.html",
    "page2.html",
    "page3.html",
    "page4.html",
    "page5.html",
    "page6.html",
    "page7.html",
    "page8.html"
];

function goToRandomPage() {
    const currentPage = window.location.pathname.split("/").pop();

    // Exclude the page the visitor is currently viewing
    const availablePages = pages.filter(
        page => page !== currentPage
    );

    // Choose a random page
    const randomIndex = Math.floor(
        Math.random() * availablePages.length
    );

    window.location.href = availablePages[randomIndex];
}
