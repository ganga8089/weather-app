const API_KEY = "d966e02bfff8e106bfc77e795851bb6c";

async function getWeather(){

const city =
document.getElementById("city").value;

if(!city) return;

const weatherURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

try{

const weatherResponse =
await fetch(weatherURL);

const weatherData =
await weatherResponse.json();

document.getElementById("weather").innerHTML = `

<h2>${weatherData.name}</h2>

<p>🌡 Temperature:
${weatherData.main.temp}°C</p>

<p>☁ Condition:
${weatherData.weather[0].main}</p>

<p>💧 Humidity:
${weatherData.main.humidity}%</p>

<p>🌬 Wind:
${weatherData.wind.speed} m/s</p>

<img
src="https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png">

`;

const forecastResponse =
await fetch(forecastURL);

const forecastData =
await forecastResponse.json();

let forecastHTML =
'<div class="forecast-grid">';

for(let i=0;i<forecastData.list.length;i+=8){

const item =
forecastData.list[i];

forecastHTML += `

<div class="forecast-card">

<p>
${new Date(item.dt_txt)
.toLocaleDateString()}
</p>

<img
src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">

<p>${item.main.temp}°C</p>

</div>

`;

}

forecastHTML += "</div>";

document.getElementById(
"forecast"
).innerHTML = forecastHTML;

}catch(error){

alert(
"City not found"
);

}

}