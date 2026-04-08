const apiKey="e573eecb3712421be8a989c7ace4f0aa";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox=document.querySelector(".searchBar input");
const searchBtn=document.querySelector(".searchBar button");
const weatherIcon=document.querySelector(".weatherIcon");


async function checkWeather(city){
    const response= await fetch(apiUrl+city+`&appid=${apiKey}`);
    var data=await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
    document.querySelector(".humid").innerHTML=data.main.humidity+"%";
    document.querySelector(".windsp").innerHTML=data.wind.speed+"km/s";

    if (data.weather[0].main=="Clouds"){
        weatherIcon.src= "image/clouds.png";
    }else if(data.weather[0].main=="Clear"){
        weatherIcon.src= "image/clear.png";
    }else if(data.weather[0].main=="Drizzle"){
        weatherIcon.src= "image/drizzle.png";
    }else if(data.weather[0].main=="Mist"){
        weatherIcon.src= "image/mist.png";
    }else if(data.weather[0].main=="Rain"){
        weatherIcon.src= "image/rain.png";        
    }else if(data.weather[0].main=="Snow"){
        weatherIcon.src= "image/snow.png";        
    }

}
searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
})

