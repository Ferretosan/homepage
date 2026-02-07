const timeEl = document.getElementById("time");
const quoteEl = document.getElementById("quote");

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const updateTime = () => {
  timeEl.textContent = timeFormatter.format(new Date());
};

const loadQuotes = async () => {
  try {
    const response = await fetch("quotes.txt", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Failed to load quotes.txt");
    }

    const text = await response.text();
    const quotes = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (quotes.length === 0) {
      quoteEl.textContent = "Add a quote to quotes.txt";
      return;
    }

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteEl.textContent = randomQuote;
  } catch (error) {
    quoteEl.textContent = "Unable to load quotes.";
  }
};

updateTime();
setInterval(updateTime, 1000);
loadQuotes();
