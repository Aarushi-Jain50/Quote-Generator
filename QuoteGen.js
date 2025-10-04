const api_url = "https://dummyjson.com/quotes/random";

async function getQuote(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // Tumhare HTML mein blockquote aur span tags hain
        const quoteElement = document.querySelector('blockquote');
        const authorElement = document.querySelector('span');
        
        if (quoteElement) {
            quoteElement.textContent = data.quote;
        }
        if (authorElement) {
            authorElement.textContent = data.author;
        }
        
    } catch (error) {
        console.error("Error:", error);
        alert("Quote load nahi ho saka. Please try again!");
    }
}

// Button pe click event add karo
const button = document.querySelector('button');
if (button) {
    button.addEventListener('click', () => {
        getQuote(api_url);
    });
}

// Page load hone pe pehla quote load karo
window.addEventListener('DOMContentLoaded', () => {
    getQuote(api_url);
});