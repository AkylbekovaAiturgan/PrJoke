// ---------- Элементы страницы ----------
const jokeBtn = document.getElementById("jokeBtn");
const copyBtn = document.getElementById("copyBtn");
const favBtn = document.getElementById("favBtn");
const jokeBox = document.getElementById("jokeBox");
const message = document.getElementById("message");
const topicSelect = document.getElementById("topicSelect");
const favList = document.getElementById("favList");
const favCount = document.getElementById("favCount");

// ---------- Переменные ----------
const MAX_FAVORITES = 5;
let currentTheme = "Programming"; // выбранная тема
let currentJoke = "";             // текст текущей шутки
let isLoading = false;            // идёт ли сейчас загрузка
let lastRequestTime = 0;          // когда был последний запрос

const MAX_SENTENCES = 3;          // максимум предложений в шутке
const MAX_LENGTH = 250;           // максимум символов в шутке
const COOLDOWN = 1000;            // пауза между запросами (мс)

// Достаем избранное из памяти браузера (если там что-то есть)
// try/catch нужен, чтобы сайт не сломался, если данные в памяти повреждены
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem("favorites")) || [];
} catch (error) {
  favorites = [];
}

// ---------- Маленькое сообщение под шуткой ----------
function showMessage(text) {
  message.textContent = text;
  setTimeout(() => {
    message.textContent = "";
  }, 2000);
}

// ---------- 1. Получение шутки из API ----------

// Превращаем данные API в обычный текст
function getJokeText(item) {
  if (item.type === "single") {
    return item.joke;
  }
  return item.setup + "\n" + item.delivery;
}

// Проверяем, что шутка короткая (до 3 предложений и до 250 символов)
function isShortJoke(text) {
  // считаем предложения по знакам . ! ?
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim() !== "");
  return sentences.length <= MAX_SENTENCES && text.length <= MAX_LENGTH;
}

async function getJoke() {
  // Защита от слишком частых нажатий
  const now = Date.now();
  if (isLoading) {
    showMessage("Please wait, loading...");
    return;
  }
  if (now - lastRequestTime < COOLDOWN) {
    showMessage("Too fast! Wait a second.");
    return;
  }

  isLoading = true;
  lastRequestTime = now;
  jokeBox.textContent = "Loading...";

  try {
    // Просим сразу 10 шуток, потом выберем из них короткую
    const url = `https://v2.jokeapi.dev/joke/${currentTheme}?safe-mode&amount=10`;
    const response = await fetch(url);

    // Ошибки сервера
    if (response.status === 429) {
      jokeBox.textContent = "Too many requests. Wait a bit and try again.";
      currentJoke = "";
      return;
    }
    if (!response.ok) {
      jokeBox.textContent = "Server error (" + response.status + "). Try again later.";
      currentJoke = "";
      return;
    }

    const data = await response.json();

    if (data.error || !data.jokes) {
      jokeBox.textContent = "No joke found, try again";
      currentJoke = "";
      return;
    }

    // Превращаем все шутки в текст и оставляем только короткие
    const shortJokes = data.jokes.map(getJokeText).filter(isShortJoke);

    if (shortJokes.length === 0) {
      jokeBox.textContent = "All jokes were too long. Press Joke again.";
      currentJoke = "";
      return;
    }

    // Берём случайную из коротких
    const randomIndex = Math.floor(Math.random() * shortJokes.length);
    currentJoke = shortJokes[randomIndex];
    jokeBox.textContent = currentJoke;
  } catch (error) {
    jokeBox.textContent = "Connection error. Check your internet.";
    currentJoke = "";
  } finally {
    // finally выполняется всегда: и при успехе, и при ошибке
    isLoading = false;
  }
}

// ---------- 2. Копирование ----------
function copyJoke() {
  if (currentJoke === "") {
    showMessage("Get a joke first");
    return;
  }

  navigator.clipboard.writeText(currentJoke);
  showMessage("Copied!");
}

// ---------- 3. Topic selection ----------
topicSelect.addEventListener("change", () => {
  currentTheme = topicSelect.value; // remember the chosen topic
  lastRequestTime = 0;              // смена темы не считается "слишком частым" кликом
  getJoke();                        // and immediately load a joke
});

// ---------- 4. Избранное ----------
function saveFavorites() {
  try {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  } catch (error) {
    showMessage("Could not save favorites");
  }
}

function renderFavorites() {
  favList.innerHTML = "";
  favCount.textContent = favorites.length;

  if (favorites.length === 0) {
    favList.innerHTML = '<li class="empty">Nothing here yet</li>';
    return;
  }

  favorites.forEach((joke, index) => {
    const li = document.createElement("li");
    li.className = "fav-item";

    const text = document.createElement("span");
    text.textContent = joke;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => removeFavorite(index));

    li.appendChild(text);
    li.appendChild(removeBtn);
    favList.appendChild(li);
  });
}

function addFavorite() {
  if (currentJoke === "") {
    showMessage("Get a joke first");
    return;
  }
  if (favorites.includes(currentJoke)) {
    showMessage("Already in favorites");
    return;
  }
  if (favorites.length >= MAX_FAVORITES) {
    showMessage("Max 5 jokes! Remove one first.");
    return;
  }

  favorites.push(currentJoke);
  saveFavorites();
  renderFavorites();
  showMessage("Added ★");
}

function removeFavorite(index) {
  favorites.splice(index, 1); // удаляем 1 элемент по номеру
  saveFavorites();
  renderFavorites();
}

// ---------- Подключаем кнопки ----------
jokeBtn.addEventListener("click", getJoke);
copyBtn.addEventListener("click", copyJoke);
favBtn.addEventListener("click", addFavorite);

// При открытии страницы показываем сохранённое избранное
renderFavorites();