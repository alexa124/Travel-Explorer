const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const imageContainer = document.getElementById("imageContainer");
const weatherContainer = document.getElementById("weatherContainer");
const mapContainer = document.getElementById("mapContainer");
const suggestionBox = document.getElementById("suggestionBox");
const recentList = document.getElementById("recentList");
const clearAllBtn = document.getElementById("clearAllBtn");

const UNSPLASH_KEY = "0CTAVm9U7hBO8f8IotXA7gCne1gGZmSOZ3k5wOpdwiI";
const WEATHER_KEY = "8785ed2cf21f3cff9103e91c04cb1148";

// 🔍 Search button
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) {
    alert("Please enter a destination name!");
    return;
  }
  fetchDestination(query);
  addRecentSearch(query);
});

// 🧾 Add recent search
function addRecentSearch(query) {
  let recent = JSON.parse(localStorage.getItem("recentSearches")) || [];
  if (!recent.includes(query)) {
    recent.unshift(query);
    if (recent.length > 5) recent.pop();
    localStorage.setItem("recentSearches", JSON.stringify(recent));
  }
  renderRecentSearches();
}

// 🧾 Render recent searches
function renderRecentSearches() {
  const recent = JSON.parse(localStorage.getItem("recentSearches")) || [];
  recentList.innerHTML = "";

  // Show/hide Clear All button
  if (clearAllBtn) {
    clearAllBtn.style.display = recent.length ? "inline" : "none";
  }

  recent.forEach((city) => {
    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-blue-50 p-2 rounded hover:bg-blue-100 cursor-pointer transition";
    li.innerHTML = `<span>${city}</span><button class="text-blue-600 hover:text-blue-800">🔍</button>`;
    li.addEventListener("click", () => {
      searchInput.value = city;
      fetchDestination(city);
    });
    recentList.appendChild(li);
  });
}

// 🗑️ Clear all button
if (clearAllBtn) {
  clearAllBtn.addEventListener("click", () => {
    localStorage.removeItem("recentSearches");
    renderRecentSearches();
  });
}

// Load existing searches on page load
renderRecentSearches();

// 🌍 Fetch data for destination
async function fetchDestination(query) {
  imageContainer.innerHTML = "Loading images...";
  weatherContainer.innerHTML = "Loading weather...";
  suggestionBox.classList.add("hidden");

  await Promise.all([fetchImage(query), fetchWeather(query)]);
}

// 🖼️ Fetch image from Unsplash
async function fetchImage(query) {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&client_id=${UNSPLASH_KEY}`
    );
    const data = await res.json();
    if (data.results.length > 0) {
      const imgUrl = data.results[0].urls.regular;
      imageContainer.innerHTML = `
        <h2 class="text-2xl font-semibold mb-2">${query}</h2>
        <img src="${imgUrl}" alt="${query}" class="rounded-xl mx-auto shadow-md" />
      `;
    } else {
      imageContainer.innerHTML = "<p>No images found.</p>";
    }
  } catch {
    imageContainer.innerHTML = "<p>Error loading images.</p>";
  }
}

// 🌦️ Fetch weather data
async function fetchWeather(query) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${WEATHER_KEY}&units=metric`
    );
    const data = await res.json();

    if (data.cod === 200) {
      const { name, main, weather, coord } = data;
      weatherContainer.innerHTML = `
        <h3 class="text-xl font-semibold mb-2">Weather in ${name}</h3>
        <p>🌡️ Temperature: ${main.temp}°C</p>
        <p>☁️ Condition: ${weather[0].description}</p>
        <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      `;
      showMap(coord.lat, coord.lon);
      showSuggestions(main.temp, weather[0].main);
    } else {
      weatherContainer.innerHTML = "<p>Weather not found.</p>";
    }
  } catch {
    weatherContainer.innerHTML = "<p>Error fetching weather.</p>";
  }
}

// 🗺️ Show map using Leaflet
function showMap(lat, lon) {
  mapContainer.innerHTML = "";
  const map = L.map("mapContainer").setView([lat, lon], 10);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);
  L.marker([lat, lon]).addTo(map).bindPopup("Destination").openPopup();
}

// 💬 Show travel suggestions
function showSuggestions(temp, condition) {
  let msg = "";
  if (temp > 30) msg = "☀️ It’s quite hot! Great for beach vacations.";
  else if (temp >= 20 && temp <= 30)
    msg = "🌤 Perfect weather for sightseeing and travel!";
  else if (temp < 20 && temp >= 10)
    msg = "🧥 Slightly cool! Great for hill station trips.";
  else msg = "❄️ Cold weather! Pack warm clothes!";

  if (condition.includes("rain")) msg += " ☔ Don’t forget your umbrella!";

  suggestionBox.textContent = msg;
  suggestionBox.classList.remove("hidden");
}
