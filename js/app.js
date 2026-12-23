const quoteCard = document.querySelector('.quote-card');
const quoteText = document.querySelector('.quote-text');
const quoteAuthor = document.querySelector('.quote-author');
const quoteCategory = document.querySelector('.quote-category');
const newQuoteBtn = document.getElementById('new-quote-btn');
const themeBtn = document.getElementById('theme-btn');
const favBtn = document.getElementById('fav-quote-btn');

let quotes = [];
let isAnimating = false;
let currentQuote = null;
const favorites = new Set();

async function loadQuotes() {
    try {
        const response = await fetch('./json/quotes.json');
        
        if (!response.ok) {
            console.error(`Error: ${response.status}`);
            return;
        }
        
        quotes = await response.json();
        showRandomQuote();
    } catch (error) {
        console.error('Could not fetch quotes: ', error);
    }
}

function showRandomQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    
    while (quotes.length > 1 && quotes[randomIndex] === currentQuote) {
        randomIndex = Math.floor(Math.random() * quotes.length);
    }
    currentQuote = quotes[randomIndex];
    
    quoteText.textContent = currentQuote.quote;
    quoteAuthor.textContent = currentQuote.author;
    quoteCategory.textContent = currentQuote.category;
    
    updateFavoriteQuote();
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
}

function updateFavoriteQuote() {
    if (!currentQuote) return;
    
    const isFav = favorites.has(currentQuote.id);
    quoteCard.classList.toggle('is-favorite', isFav);
    favBtn.innerHTML = isFav ? '&starf; Favorite Quote' : '&star; Mark as favorite';
}

function transitionToNewQuote() {
    if (isAnimating) return;
    
    isAnimating = true;
    quoteCard.classList.add('fly-out');
    
    setTimeout(() => {
        showRandomQuote();
        
        quoteCard.classList.remove('fly-out');
        quoteCard.classList.add('fly-in');
        
        void quoteCard.offsetWidth;
        
        quoteCard.classList.remove('fly-in');
        isAnimating = false;
    }, 300);
    
}

newQuoteBtn.addEventListener('click', transitionToNewQuote);
themeBtn.addEventListener('click', toggleTheme);
favBtn.addEventListener('click', () => {
    if (!currentQuote) return;
    
    if (favorites.has(currentQuote.id)) {
        favorites.delete(currentQuote.id);
    } else {
        favorites.add(currentQuote.id);
    }
    updateFavoriteQuote();
});

loadQuotes();
