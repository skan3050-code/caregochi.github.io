
// ================================
// RANDOM NAVIGATION WITHOUT REPETITION
// ================================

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

const STORAGE_KEY = "caregochi_random_page_queue";

// Shuffle pages randomly
function shufflePages(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// Identify the current page
function getCurrentPage() {
    return window.location.pathname.split("/").pop() || "index.html";
}

// Navigate to the next random page
function goToNextPage() {

    const currentPage = getCurrentPage();

    let queue;

    // Retrieve the remaining pages
    try {
        queue = JSON.parse(
            sessionStorage.getItem(STORAGE_KEY)
        );
    } catch (error) {
        queue = null;
    }

    // Check whether the saved queue is valid
    if (
        !Array.isArray(queue) ||
        queue.some(page => !pages.includes(page)) ||
        new Set(queue).size !== queue.length
    ) {
        queue = shufflePages(
            pages.filter(page => page !== currentPage)
        );
    }

    // If all pages have been visited, start a new round
    if (queue.length === 0) {

        queue = shufflePages(pages);

        // Avoid immediately returning to the current page
        if (queue[0] === currentPage) {
            [queue[0], queue[1]] =
                [queue[1], queue[0]];
        }
    }

    // Select the next page
    const nextPage = queue.shift();

    // Save the remaining pages
    sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(queue)
    );

    // Navigate
    window.location.href = nextPage;
}
