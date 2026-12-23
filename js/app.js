const quoteText = document.querySelector('.quote-text');
const quoteAuthor = document.querySelector('.quote-author');
const quoteCategory = document.querySelector('.quote-category');
const newQuoteBtn = document.getElementById('new-quote-btn');

let quotes = []; // stores quotes from quotes.json

async function loadQuotes() {
    try {
        const response = await fetch('./json/quotes.json');
        
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        
        quotes = await response.json();
        console.log(quotes);
        
        return quotes;
    } catch (error) {
        console.error('Could not fetch quotes: ', error);
    }
}

function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const current = quotes[randomIndex];
    
    quoteText.textContent = current.quote;
    quoteAuthor.textContent = current.author;
    quoteCategory.textContent = current.category;
}


newQuoteBtn.addEventListener('click', showRandomQuote);

loadQuotes();