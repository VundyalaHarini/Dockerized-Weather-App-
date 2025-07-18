async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const apiKey = 'YOUR_API_KEY'; // Replace with OpenWeatherMap API key
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
  const data = await response.json();

  if (data.cod === 200) {
    document.getElementById('weatherResult').innerHTML = `
      <p><strong>${data.name}, ${data.sys.country}</strong></p>
      <p>🌡️ Temp: ${data.main.temp}°C</p>
      <p>☁️ Condition: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } else {
    document.getElementById('weatherResult').innerHTML = "City not found!";
  }
}
