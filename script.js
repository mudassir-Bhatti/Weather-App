document.addEventListener("DOMContentLoaded",()=>{
    const apiURL="https://api.openweathermap.org/data/2.5/weather?&appid=7fdbabeb059fef7c1c82ae33f2ff9158&units=metric&q=";

   
    let searchBtn=document.querySelector("#search-btn");
      let userInput=document.querySelector("#user-input");




    async function checkWeather(city){
        const response= await fetch(apiURL + city);
        var data= await response.json();
        // console.log(data);
       

        document.querySelector("#temp").innerHTML=Math.round(data.main.temp) + "°c";

        document.querySelector("#city").innerHTML=data.name;
        document.querySelector("#humidity").innerHTML=data.main.humidity +"%";
        document.querySelector("#wind").innerHTML=Math.round(data.wind.speed) +" km/h";
        if(data.weather[0].description=="broken clouds"){
            document.querySelector("#icon").innerHTML="<i class='ri-sun-cloudy-fill'></i>";
        }else if(data.weather[0].main=="Clear"){
            document.querySelector("#icon").innerHTML="<i class='ri-sun-fill'></i>";

        }else if(data.weather[0].description=="overcast clouds"){
            document.querySelector("#icon").innerHTML="<i class='ri-cloud-windy-fill'></i>";
        }else if(data.weather[0].main=="Rain"){
            document.querySelector("#icon").innerHTML="<i class='ri-showers-line'></i>";

        }else if(data.weather[0].description=="scattered clouds"){
            document.querySelector("#icon").innerHTML="<i class='ri-sun-cloudy-fill'></i>";
        }else if(data.weather[0].description=="few clouds"){
            document.querySelector("#icon").innerHTML="<i class='ri-sun-cloudy-fill'></i>";
        }else{
            document.querySelector("#icon").innerHTML="<i class='ri-sun-cloudy-fill'></i>";

        };
        userInput.value="";

};

    searchBtn.addEventListener("click",()=>{
        // console.log(userInput.value);
        checkWeather(userInput.value);

    })

    document.addEventListener("keypress",(e)=>{
        if(e.key=="Enter"){
        checkWeather(userInput.value);

        }

    })


    

    
})