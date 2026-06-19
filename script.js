async function getWeather() {

    let city = document.getElementById("city").value;

    let apiKey = "13b7c7b1483d29f8c938dc8fd08bdef8";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        let response = await fetch(url);
        let data = await response.json();

        document.getElementById("result").innerHTML = `
        <h2>${data.name}</h2>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].main}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {

        document.getElementById("result").innerHTML =
        "<h2>City not found!</h2>";

    }
}