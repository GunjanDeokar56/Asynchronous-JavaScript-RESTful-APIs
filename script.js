const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const condition = document.getElementById("condition");

const weatherCard = document.getElementById("weatherCard");
const errorMessage = document.getElementById("errorMessage");

const API_KEY = "42ee24c912acea675418c8f039e99826";

async function getWeather(city) {

    try {

        errorMessage.textContent = "";
        weatherCard.style.display = "none";

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found!");
        }

        const data = await response.json();

        displayWeather(data);

    }
    catch(error) {

        errorMessage.textContent = error.message;

    }
}

function displayWeather(data) {

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `${data.main.temp} °C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;

    condition.textContent =
        data.weather[0].description;

    weatherCard.style.display = "block";
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city === "") {
        errorMessage.textContent =
            "Please enter a city name";
        return;
    }

    getWeather(city);
});

cityInput.addEventListener("keypress", (event) => {

    if(event.key === "Enter") {

        searchBtn.click();

    }

});