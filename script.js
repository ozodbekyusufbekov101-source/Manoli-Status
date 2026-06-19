const quotes = {
    uz: [{ text: "Hayot - bu siz boshqa rejalarni tuzish bilan band bo'lganingizda sodir bo'ladigan narsa.", author: "Jon Lennon" }, { text: "Boshqalarning fikri bilan yashash – o'zingni yo'qotishdir.", author: "Stiv Jobs" }],
    ru: [{ text: "Жизнь — это то, что происходит, пока вы строите планы.", author: "Джон Леннон" }, { text: "Ваше время ограничено, не тратьте его на чужую жизнь.", author: "Стив Джобс" }],
    en: [{ text: "Life is what happens when you're busy making other plans.", author: "John Lennon" }, { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" }]
};

let currentLang = 'uz';

function setLang(lang) {
    currentLang = lang;
    document.querySelectorAll('button[id^="btn-"]').forEach(btn => btn.classList.remove('lang-active'));
    document.getElementById(`btn-${lang}`).classList.add('lang-active');
    updateQuote();
}

function updateQuote() {
    const randomQuote = quotes[currentLang][Math.floor(Math.random() * quotes[currentLang].length)];
    document.getElementById('quote-text').innerText = `"${randomQuote.text}"`;
    document.getElementById('author-name').innerText = randomQuote.author;
}

function handleDiceClick() {
    const diceIcon = document.getElementById('dice-icon');
    diceIcon.classList.add('spinning');
    setTimeout(() => {
        updateQuote();
        diceIcon.classList.remove('spinning');
        lucide.createIcons();
    }, 300);
}

function copyToClipboard() {
    const text = document.getElementById('quote-text').innerText + " - " + document.getElementById('author-name').innerText;
    navigator.clipboard.writeText(text);
    alert("Nusxalandi!");
}

function shareOnTwitter() {
    const text = document.getElementById('quote-text').innerText + " - " + document.getElementById('author-name').innerText;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
}

function shareOnTelegram() {
    const text = document.getElementById('quote-text').innerText + " - " + document.getElementById('author-name').innerText;
    window.open(`https://t.me/share/url?url=&text=${encodeURIComponent(text)}`, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
});