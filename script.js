document.addEventListener('DOMContentLoaded', () => {
    const API_KEY = '5986df1ab4160f5b2e383586a076cdae'; 
    const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

    const cityInput = document.getElementById('cityInput');
    const searchBtn = document.getElementById('searchBtn');
    const message = document.getElementById('message');
    const weatherDataContainer = document.getElementById('weatherData');
    
    
    const cityNameEl = document.getElementById('cityName');
    const weatherIconEl = document.getElementById('weatherIcon');
    const descriptionEl = document.getElementById('description');
    const temperatureEl = document.getElementById('temperature');
    const humidityEl = document.getElementById('humidity');
    const windSpeedEl = document.getElementById('windSpeed');

    displayMessage("Welcome! Enter a city.");

    searchBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeatherData(city);
        } else {
            displayMessage("Please enter a city name.");
        }
    });

    // --- Helper Functions ---

function displayMessage(text, isError = false) {
        message.textContent = text;
        message.style.color = isError ? 'red' : '#333';
        message.style.display = 'block';
        weatherDataContainer.style.display = 'none';
    }

    function updateWeatherUI(data) {
        message.style.display = 'none';
        weatherDataContainer.style.display = 'block';
        cityNameEl.textContent = `City Name: ${data.name}, ${data.sys.country}`;
        descriptionEl.textContent = `Weather Description: ${data.weather[0].main}`;   
        const tempC = (data.main.temp - 273.15).toFixed(2); 
        temperatureEl.textContent = `${tempC}°C`;        
        humidityEl.textContent = `${data.main.humidity}%`;        
        const windKmh = (data.wind.speed * 3.6).toFixed(2); 
        windSpeedEl.textContent = `${windKmh} km/h`;
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        
        // Clear previous content
        weatherIconEl.innerHTML = ''; 
        
        const img = document.createElement('img');
        img.src = iconUrl;
        weatherIconEl.appendChild(img);
        
        
    }

    async function fetchWeatherData(city) {
        displayMessage("Fetching weather data...");        
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}`;        
        try {
            const response = await fetch(url);            
            if (!response.ok) {
                throw new Error(`Error: ${response.status} - City not found or API issue.`);}            
            const data = await response.json();
            updateWeatherUI(data);}
        catch (error) {
            console.error('Fetch error:', error);
            displayMessage("Could not retrieve weather for that city. Please check the name.", true);
        }
    }
});