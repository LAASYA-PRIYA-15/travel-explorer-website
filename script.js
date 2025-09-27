// Get DOM elements
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

// Replace with your actual API keys
const UNSPLASH_KEY = "iK0UxWbJj76wVapMMvIZyBYxyaJfzSOw1WfIVgyu-YI"; // Unsplash
const WEATHER_KEY = "c973231e79489ef41e32f615cb8b1e67";           // OpenWeatherMap

// Event listener for the Explore button
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    fetchDestinationData(query);
  } else {
    resultsDiv.innerHTML = "<p>❌ Please enter a destination.</p>";
  }
});

// Function to fetch image and weather data
async function fetchDestinationData(place) {
  resultsDiv.innerHTML = "<p>Loading...</p>";

  try {
    // Fetch image from Unsplash
    const unsplashRes = await fetch(
      `https://api.unsplash.com/search/photos?query=${place}&client_id=${UNSPLASH_KEY}&per_page=1`
    );
    const unsplashData = await unsplashRes.json();
    const imageUrl = unsplashData.results?.[0]?.urls?.regular || "";

    // Fetch weather from OpenWeatherMap
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=${WEATHER_KEY}&units=metric`
    );
    const weatherData = await weatherRes.json();

    // Handle invalid city
    if (weatherData.cod !== 200) {
      resultsDiv.innerHTML = `<p>❌ Could not find weather for "${place}". Please try another location.</p>`;
      return;
    }

    // Display results
    resultsDiv.innerHTML = `
      <div class="result-card">
        <h2>${place}</h2>
        ${imageUrl ? `<img src="${imageUrl}" alt="${place} image" width="400">` : "<p>No image found</p>"}
        <p><strong>Weather:</strong> ${weatherData.weather[0].description}</p>
        <p><strong>Temperature:</strong> ${weatherData.main.temp}°C</p>
      </div>
    `;
  } catch (err) {
    resultsDiv.innerHTML = "<p>❌ Error fetching data. Please try again.</p>";
    console.error("Fetch error:", err);
  }
}
