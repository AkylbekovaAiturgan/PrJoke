# 🤡 Joke Generation

A small website that generates random jokes by topic. Built with plain **HTML, CSS and JavaScript** (no frameworks) and the free **JokeAPI**.

## ✨ Features

- **Random jokes** – press **Joke** to get a new joke from the API.
- **5 topics** – choose a topic in the dropdown menu: Programming, Puns, Spooky, Christmas, Misc.
- **Copy** – copies the current joke to the clipboard.
- **Favorites (max 5)** – save your best jokes, remove them with ✕. Favorites are stored in the browser (`localStorage`), so they stay after you close the page.
- **Short jokes only** – jokes longer than 3 sentences or 250 characters are filtered out.
- **Error handling** – protection from too frequent clicks, server errors, rate limit (HTTP 429) and no internet connection.
- **Safe mode** – the API is called with `safe-mode`, so inappropriate jokes are not shown.
- **Custom favicon** – a clown icon in the browser tab.

## 🛠 Technologies

| Technology | What it is used for |
|---|---|
| HTML5 | Page structure |
| CSS3 | Design: card, buttons, custom dropdown, layout (Flexbox) |
| JavaScript (ES6) | Logic: API requests, filtering, copy, favorites |
| [JokeAPI v2](https://jokeapi.dev) | Source of jokes |
| `localStorage` | Saving favorites in the browser |

## 📁 Project structure

```
joke-generation/
├── index.html     # page structure
├── style.css      # design
├── script.js      # all logic
├── clown.png      # card background image
├── favicon.svg    # tab icon
└── README.md
```

## 🚀 How to run

1. Download or clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/joke-generation.git
   ```
2. Make sure all files are in **one folder**.
3. Open `index.html` in your browser. An internet connection is required (the jokes come from the API).

No installation and no API key are needed.

## 🔌 API

The project uses the free [JokeAPI](https://jokeapi.dev). Example request:

```
https://v2.jokeapi.dev/joke/Programming?safe-mode&amount=10
```

The site asks for 10 jokes at once and then picks a random **short** one from them.

## 🌐 Live demo

<!-- Add your link here, for example GitHub Pages -->
`https://YOUR-USERNAME.github.io/joke-generation/`

## 📌 Notes

- Jokes from the API are in English.
- The clown illustration (`clown.png`) is the author's design.

## 👩‍💻 Author

**Your Name** – Group: YOUR GROUP – Ala-Too International University
