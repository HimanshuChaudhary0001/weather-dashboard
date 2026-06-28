const API_KEY = "468ff3e27f212058cba36740947e96ef";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const findWeatherBtn = document.getElementById("findWeather");
const district = document.getElementById("district");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const feelsLike = document.getElementById("feelsLike");
const maxTemp = document.getElementById("maxTemp");
const minTemp = document.getElementById("minTemp");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const icon = document.querySelector(".icon");

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value);
    }
});

findWeatherBtn.addEventListener("click", () => {
    getWeather(district.value);
});

document.querySelectorAll(".city-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        getWeather(btn.innerText);
    });
});

document.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        getWeather(btn.innerText);
    });
});
async function getWeather(city) {

    if (city.trim() === "") {
        alert("Please enter a city name.");
        return;
    }

    cityName.innerHTML = "Loading...";
    temp.innerHTML = "--";
    condition.innerHTML = "Fetching Weather...";
    icon.innerHTML = "⏳";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        updateWeather(data);

    } catch (error) {

        cityName.innerHTML = "❌ City Not Found";
        temp.innerHTML = "--";
        condition.innerHTML = "Please enter a valid city.";
        humidity.innerHTML = "--";
        wind.innerHTML = "--";
        visibility.innerHTML = "--";
        feelsLike.innerHTML = "--";
        maxTemp.innerHTML = "--";
        minTemp.innerHTML = "--";
        sunrise.innerHTML = "--";
        sunset.innerHTML = "--";
        icon.innerHTML = "❌";

    }

}
function updateWeather(data) {

    cityName.innerHTML = data.name + ", " + data.sys.country;

    temp.innerHTML = Math.round(data.main.temp) + "°C";

    condition.innerHTML =
        data.weather[0].main + " • " +
        data.weather[0].description;

    feelsLike.innerHTML =
        Math.round(data.main.feels_like) + "°C";

    humidity.innerHTML =
        data.main.humidity + "%";

    wind.innerHTML =
        data.wind.speed + " m/s";

    visibility.innerHTML =
        (data.visibility / 1000).toFixed(1) + " km";

    maxTemp.innerHTML =
        Math.round(data.main.temp_max) + "°C";

    minTemp.innerHTML =
        Math.round(data.main.temp_min) + "°C";

    sunrise.innerHTML =
        new Date(data.sys.sunrise * 1000)
        .toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    sunset.innerHTML =
        new Date(data.sys.sunset * 1000)
        .toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    const weather = data.weather[0].main;

    switch (weather) {

        case "Clear":

            icon.innerHTML = "☀️";

            // background handled by CSS

            break;

        case "Clouds":

            icon.innerHTML = "☁️";

            // background handled by CSS

            break;

        case "Rain":

            icon.innerHTML = "🌧️";

            // background handled by CSS

            break;

        case "Snow":

            icon.innerHTML = "❄️";

            // background handled by CSS

            break;

        case "Thunderstorm":

            icon.innerHTML = "⛈️";

            // background handled by CSS

            break;

        case "Mist":
        case "Fog":
        case "Haze":

            icon.innerHTML = "🌫️";

            // background handled by CSS

            break;

        default:

            icon.innerHTML = "🌤️";

            // background handled by CSS

    }

}
// Default Weather on Page Load
window.addEventListener("load", () => {
    getWeather("Delhi");
});

// Clear input after successful search
searchBtn.addEventListener("click", () => {
    cityInput.value = "";
});

// Search selected city from dropdown
district.addEventListener("change", () => {
    if (
        district.value !== "Choose City" &&
        district.value !== "Select City"
    ) {
        getWeather(district.value);
    }
});

// Highlight selected popular city
document.querySelectorAll(".city-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".city-btn").forEach(btn => {
            btn.classList.remove("active-city");
        });

        button.classList.add("active-city");

    });

});

// Highlight selected favourite city
document.querySelectorAll(".fav-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".fav-btn").forEach(btn => {
            btn.classList.remove("active-city");
        });

        button.classList.add("active-city");

    });

});