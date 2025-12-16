const API_KEY = "31452ef357493aca92c844c24393f9f3";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const cityName = document.getElementById("cityName");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const errorMsg = document.getElementById("errorMsg");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === ''){
        alert("Please enter a city name.");
        return;
    }
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    fetch(apiUrl).then(res =>{
        if (!res.ok){
            throw new Error("City not found");
        }
        return res.json();
    })
    .then((data)=>{
        weatherIcon.src = 'https://openweathermap.org/img/wn/' + data.weather[0].icon + '.png';
        temperature.innerHTML =  Math.round(data.main.temp) + '°C';
        weatherCondition.innerHTML =   data.weather[0].description;
        cityName.innerHTML = data.name;
        humidity.innerHTML = 'Humidity: ' + data.main.humidity + '%';
        windSpeed.innerHTML = "Wind Speed:" + data.wind.speed + ' km/h';
        errorMsg.style.display = 'none';
    })
    .catch((error)=>{
        errorMsg.style.display = 'block';
        errorMsg.innerHTML = error.message;
    });
});