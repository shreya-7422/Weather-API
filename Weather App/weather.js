const apiKey = "7c2bf621073ccdcf06358a162366dfc0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBth = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    const data = await response.json();
    if(data.cod !== 200){
        alert("City Not Found");
        return ;
    }
    
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =Math.round(data.main.temp) +"°C";
    document.querySelector(".humidity-percent").innerHTML = data.main.humidity + " %";
    document.querySelector(".wind-speed").innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "clear.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "drizzle.png";
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "mist.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "rain.png";
    }
    else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "snow.png";
    }
    document.querySelector(".weather").style.display = "flex";
    document.querySelector(".details").style.display = "flex";
} 


searchBth.addEventListener("click",()=>{
    checkWeather(searchBox.value);
    searchBox.value = "";
});
searchBox.addEventListener("keypress",function(e){
    if(e.key === "Enter"){
        checkWeather(searchBox.value);
        searchBox.value = "";
    }
});