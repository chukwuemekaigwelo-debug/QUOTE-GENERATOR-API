const quote = document.getElementById('quote');
const author = document.getElementById('author');
const btn = document.getElementById('btn');

const apiUrl = "https://dummyjson.com/quotes/random";

async function getQuote() {
    try {
        quote.innerHTML = 'Loading...';
        author.innerHTML = '';

        const response = await fetch(apiUrl);
        const data = await response.json();

        quote.innerHTML = `"${data.quote}"`;
        author.innerHTML = `- ${data.author}`;
    } catch (error) {
        quote.innerHTML = 'Failed To Fetch Quote';
        author.innerHTML = '';
        console.log(error);
    }
}

btn.addEventListener('click', getQuote);