 // Get elements from HTML
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");

// Check whether JS is connected
alert("JS Connected");

// Your OpenWeatherMap API Key
 const apiKey = "0cfe95fe71a80ab8f4ea04144d334678";
// Function to fetch weather
async function getWeather() {

    const cityName = cityInput.value.trim();

    // Check if input is empty
    if (cityName === "") {

        city.textContent = "Please enter a city name";
        temp.textContent = "";
        desc.textContent = "";
        humidity.textContent = "";

        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (data.cod != 200) {

            city.textContent = data.message;
            temp.textContent = "";
            desc.textContent = "";
            humidity.textContent = "";

            return;
        }

        city.textContent = `City: ${data.name}`;
        temp.textContent = `Temperature: ${data.main.temp} °C`;
        desc.textContent = `Weather: ${data.weather[0].description}`;
        humidity.textContent = `Humidity: ${data.main.humidity}%`;

    } catch (error) {

        console.log(error);

        city.textContent = "Something went wrong!";
        temp.textContent = "";
        desc.textContent = "";
        humidity.textContent = "";
    }
}

// Search button click
searchBtn.addEventListener("click", getWeather);

// Press Enter to search
cityInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        getWeather();
    }

});