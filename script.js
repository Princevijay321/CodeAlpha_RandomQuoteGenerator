const quotes = [
  {
    text: "Dream big, work hard, and make it happen.",
    author: "Unknown"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
  },
  {
    text: "Your only limit is your mind.",
    author: "Unknown"
  }
];

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteButton = document.getElementById("new-quote-btn");

let previousIndex = -1;

function generateQuote() {
  if (!quoteText || !quoteAuthor) {
    console.error("Quote text or author element was not found. Check the HTML IDs.");
    return;
  }

  let randomIndex;

  // Pick a different quote from the one currently displayed.
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (quotes.length > 1 && randomIndex === previousIndex);

  previousIndex = randomIndex;
  const selectedQuote = quotes[randomIndex];

  quoteText.textContent = selectedQuote.text;
  quoteAuthor.textContent = "— " + selectedQuote.author;
}

if (newQuoteButton) {
  newQuoteButton.addEventListener("click", generateQuote);
  generateQuote();
} else {
  console.error("New quote button was not found. Check the HTML ID.");
}

// Copy Quote Function

const copyQuoteButton = document.getElementById("copy-quote-btn");

copyQuoteButton.addEventListener("click", function () {

    const quote = quoteText.textContent;
    const author = quoteAuthor.textContent;

    const fullQuote = quote + "\n" + author;

    navigator.clipboard.writeText(fullQuote)
        .then(function () {
            copyQuoteButton.textContent = "✓ Copied!";
        })
        .catch(function () {
            copyQuoteButton.textContent = "Copy Failed!";
        });

});

// Share Quote Function

const shareQuoteButton = document.getElementById("share-quote-btn");

shareQuoteButton.addEventListener("click", async function () {

    const quote = quoteText.textContent;
    const author = quoteAuthor.textContent;

    const fullQuote = quote + "\n" + author;

    if (navigator.share) {

        try {
            await navigator.share({
                title: "Inspirational Quote",
                text: fullQuote
            });
        } catch (error) {
            console.log("Sharing cancelled or failed:", error);
        }

    } else {
        alert("Sharing is not supported on this browser. Please use Copy Quote.");
    }

});
