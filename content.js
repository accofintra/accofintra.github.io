// EDIT THIS FILE TO UPDATE THE WEBSITE.
// To add a guide, team member or glossary term, copy an existing entry, change the words and save.
window.SITE = {
  email: "accofintra@gmail.com",
  linkedin: "https://www.linkedin.com/company/accofintra/",
  instagram: "https://www.instagram.com/accofintra",
  game: "https://parthmojidra.github.io/ORIGIN/",

  // Add ORIGIN screenshots here once they are in the assets folder.
  // Example: { file: "assets/city.jpg", text: "The city in the morning" }
  screenshots: [],

  subjects: [
    { big: "ACCO", rest: "untancy", name: "Accountancy",
      line: "How a business records what it earns, spends, owns and owes.",
      guides: [ { title: "Introduction to\nAccountancy", link: "https://drive.google.com/file/d/1XOHcaJzW4DaPKhDDAeCGb55-JWGr_g8m/view?usp=sharing" } ] },
    { big: "FIN", rest: "ance", name: "Finance",
      line: "How to plan, grow and protect the money you have.",
      guides: [ { title: "Introduction to\nFinance", link: "https://drive.google.com/file/d/17SW0ZQvxZlIW1XT8AP7w4iZE0OMgYmGT/view?usp=sharing" } ] },
    { big: "TRA", rest: "ding", name: "Trading",
      line: "How markets work, and how to respect risk.",
      guides: [ { title: "Introduction to\nTrading", link: "https://drive.google.com/file/d/1vDH4FW-kMBDxsWUsJ7Ewh0NiWR4cS8PJ/view?usp=sharing" } ] }
  ],

  team: [
    { name: "Parth Harshad Mojidra", role: "Founder and CEO", photo: "assets/parth.jpg", quote: "Face the Failure, Until the Failure fails to Face you." },
    { name: "Praney Kokre", role: "Financial Research Associate", photo: "assets/praney.jpg", quote: "Dream is not that which you see while sleeping, it is something that does not let you sleep." },
    { name: "Altamash Khan", role: "Marketing and Growth Associate", photo: "assets/altamash.jpg", quote: "Silence speaks where words fail." },
    { name: "Tirth Mojidra", role: "AI Systems Engineer", photo: "assets/tirth.jpg", quote: "The darkest nights create the brightest tomorrows." },
    { name: "Dhruvin Jain", role: "Operations and Management Associate", photo: "assets/dhruvin.jpg", quote: "Be so focused on your goals that distractions start feeling like insults." },
    { name: "Gahan Sangoi", role: "Digital Marketing Strategist", photo: "assets/gahan.jpg", quote: "Two steps forward, one back, a dream forever out of reach." }
  ],

  // subject must match one of the subject names above
  glossary: [
    { term: "Asset", subject: "Accountancy", meaning: "Something a business owns or controls that is expected to bring it value, such as cash, stock or machinery." },
    { term: "Liability", subject: "Accountancy", meaning: "An amount owed to someone else, such as a loan or an unpaid supplier bill." },
    { term: "Equity", subject: "Accountancy", meaning: "What is left for the owners after liabilities are taken away from assets." },
    { term: "Balance sheet", subject: "Accountancy", meaning: "A snapshot of assets, liabilities and equity on one date. Assets always equal the other two added together." },
    { term: "Depreciation", subject: "Accountancy", meaning: "Spreading the cost of a long-lasting asset over the years it is used." },
    { term: "Working capital", subject: "Accountancy", meaning: "Current assets minus current liabilities. It shows the room a business has for day-to-day costs." },
    { term: "Compounding", subject: "Finance", meaning: "Earning returns on your past returns as well as on the money you first put in." },
    { term: "SIP", subject: "Finance", meaning: "Systematic Investment Plan. A fixed amount put into a mutual fund at regular intervals." },
    { term: "Inflation", subject: "Finance", meaning: "A general rise in prices, which means the same money buys less over time." },
    { term: "Emergency fund", subject: "Finance", meaning: "Easily reached savings kept aside for surprises such as a job loss or a repair." },
    { term: "EMI", subject: "Finance", meaning: "Equated Monthly Instalment. A fixed loan payment that covers interest and part of the principal." },
    { term: "Diversification", subject: "Finance", meaning: "Spreading money across different investments so that one bad result hurts less." },
    { term: "Stop-loss", subject: "Trading", meaning: "An order meant to close a trade once the price hits a set level. In a fast market the actual price can be worse." },
    { term: "Candlestick", subject: "Trading", meaning: "A chart mark showing the open, high, low and close of a price over one period." },
    { term: "Liquidity", subject: "Trading", meaning: "How easily something can be bought or sold without moving its price much." },
    { term: "Volatility", subject: "Trading", meaning: "How widely and quickly a price moves. Higher volatility means less certain outcomes." },
    { term: "Leverage", subject: "Trading", meaning: "Using borrowed money or margin to hold a larger position. It enlarges losses as well as gains." },
    { term: "Bid-ask spread", subject: "Trading", meaning: "The gap between the highest price a buyer offers and the lowest a seller accepts." }
  ]
};
