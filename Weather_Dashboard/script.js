// ==========================================
// Weather Dashboard
// Asynchronous JavaScript & RESTful APIs
// ==========================================


// ==========================================
// API URLs
// ==========================================

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";


// ==========================================
// DOM Elements
// ==========================================

const weatherForm =
    document.getElementById("weatherForm");

const cityInput =
    document.getElementById("cityInput");

const searchButton =
    document.getElementById("searchButton");

const loading =
    document.getElementById("loading");

const errorMessage =
    document.getElementById("errorMessage");

const weatherCard =
    document.getElementById("weatherCard");

const cityName =
    document.getElementById("cityName");

const countryName =
    document.getElementById("countryName");

const temperature =
    document.getElementById("temperature");

const weatherDescription =
    document.getElementById("weatherDescription");

const humidity =
    document.getElementById("humidity");

const windSpeed =
    document.getElementById("windSpeed");

const feelsLike =
    document.getElementById("feelsLike");

const cloudCover =
    document.getElementById("cloudCover");

const updatedTime =
    document.getElementById("updatedTime");


// ==========================================
// Weather code descriptions
// ==========================================

function getWeatherDescription(code) {

    const weatherCodes = {

        0: "Clear sky",

        1: "Mainly clear",

        2: "Partly cloudy",

        3: "Overcast",

        45: "Fog",

        48: "Depositing rime fog",

        51: "Light drizzle",

        53: "Moderate drizzle",

        55: "Dense drizzle",

        61: "Slight rain",

        63: "Moderate rain",

        65: "Heavy rain",

        71: "Slight snow",

        73: "Moderate snow",

        75: "Heavy snow",

        80: "Slight rain showers",

        81: "Moderate rain showers",

        82: "Violent rain showers",

        95: "Thunderstorm",

        96: "Thunderstorm with slight hail",

        99: "Thunderstorm with heavy hail"

    };


    return weatherCodes[code] ||
        "Unknown weather condition";

}


// ==========================================
// Show loading state
// ==========================================

function showLoading() {

    loading.classList.remove("hidden");

    searchButton.disabled = true;

    searchButton.textContent = "Searching...";

}


// ==========================================
// Hide loading state
// ==========================================

function hideLoading() {

    loading.classList.add("hidden");

    searchButton.disabled = false;

    searchButton.textContent = "Search";

}


// ==========================================
// Show error
// ==========================================

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove(
        "hidden"
    );

    weatherCard.classList.add(
        "hidden"
    );

}


// ==========================================
// Clear error
// ==========================================

function clearError() {

    errorMessage.textContent = "";

    errorMessage.classList.add(
        "hidden"
    );

}


// ==========================================
// Find city coordinates
// ==========================================

async function getCityCoordinates(city) {

    const url =
        `${GEOCODING_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;


    const response =
        await fetch(url);


    if (!response.ok) {

        throw new Error(
            "Unable to connect to the location service."
        );

    }


    const data =
        await response.json();


    if (
        !data.results ||
        data.results.length === 0
    ) {

        throw new Error(
            `City "${city}" was not found. Please check the spelling.`
        );

    }


    return data.results[0];

}


// ==========================================
// Fetch weather data
// ==========================================

async function getWeatherData(
    latitude,
    longitude
) {

    const url =
        `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,cloud_cover,wind_speed_10m&timezone=auto`;


    const response =
        await fetch(url);


    if (!response.ok) {

        throw new Error(
            "Unable to retrieve weather data."
        );

    }


    return await response.json();

}


// ==========================================
// Display weather
// ==========================================

function displayWeather(
    location,
    weatherData
) {

    const current =
        weatherData.current;


    cityName.textContent =
        location.name;


    countryName.textContent =
        `${location.country} (${location.country_code})`;


    temperature.textContent =
        Math.round(
            current.temperature_2m
        );


    weatherDescription.textContent =
        getWeatherDescription(
            current.weather_code
        );


    humidity.textContent =
        `${current.relative_humidity_2m}%`;


    windSpeed.textContent =
        `${current.wind_speed_10m} km/h`;


    feelsLike.textContent =
        `${Math.round(
            current.apparent_temperature
        )}°C`;


    cloudCover.textContent =
        `${current.cloud_cover}%`;


    updatedTime.textContent =
        `Last updated: ${current.time}`;


    weatherCard.classList.remove(
        "hidden"
    );

}


// ==========================================
// Main weather search
// ==========================================

async function searchWeather(city) {

    try {

        clearError();

        showLoading();


        // Step 1:
        // Find city coordinates

        const location =
            await getCityCoordinates(city);


        // Step 2:
        // Get weather using coordinates

        const weatherData =
            await getWeatherData(
                location.latitude,
                location.longitude
            );


        // Step 3:
        // Display data

        displayWeather(
            location,
            weatherData
        );


    } catch (error) {

        console.error(
            "Weather API Error:",
            error
        );


        showError(
            error.message ||
            "Something went wrong. Please try again."
        );


    } finally {

        hideLoading();

    }

}


// ==========================================
// Form submission
// ==========================================

weatherForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const city =
            cityInput.value.trim();


        if (city === "") {

            showError(
                "Please enter a city name."
            );

            return;

        }


        searchWeather(city);

    }
);