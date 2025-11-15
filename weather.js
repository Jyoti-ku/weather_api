const inputbox = document.querySelector('.input-box');
const searchbtn= document.getElementById('searchbtn');
const weatherimg = document.querySelector('.wather-img');
const temprature = document.querySelector('.temprature');
const description = document.querySelector('.description');
const humdity = document. getElementById('humdity');
const wind = document.getElementById('wind-speed');

const weather_body = document.querySelector('.weather-body');



  async  function checkWeather(city){ 
   const api_key ="a07fb9744871a8f226aad8e74e26abbe"
const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;


const weather_data =  await fetch(`${url}`).then(Response =>
    Response.json());

if(weather_data.cod==='404'){
  console.log("error");
  weather_body.style.display ="none";
  return;

}
weather_body.style.display ="flex";


    
    temprature.innerHTML= `${Math.round  (weather_data.main.temp-273.15)}°C`;
    description.innerHTML=`${weather_data.weather[0].description}`;

    humdity.innerHTML= `${ weather_data.main.humidity}%`
   console.log(weather_data);

 wind.innerHTML = `${weather_data.wind.speed}km/h`;

switch( weather_data.weather[0].main){
  case 'Clouds':
   weatherimg.src ="https://raw.githubusercontent.com/CodeTraversal/JavaScript-Projects/a45b12bc716fea3b53c458d2b712e73ef1f5dcfa/Weather%20App/assets/cloud.png";
break;
   case 'Clear':
    weatherimg.src ="https://raw.githubusercontent.com/CodeTraversal/JavaScript-Projects/a45b12bc716fea3b53c458d2b712e73ef1f5dcfa/Weather%20App/assets/clear.png";
break;

    case 'Rain':
      weatherimg.src ="https://raw.githubusercontent.com/CodeTraversal/JavaScript-Projects/a45b12bc716fea3b53c458d2b712e73ef1f5dcfa/Weather%20App/assets/rain.png";
break;
      case 'Snow':
        weatherimg.src ="https://raw.githubusercontent.com/CodeTraversal/JavaScript-Projects/a45b12bc716fea3b53c458d2b712e73ef1f5dcfa/Weather%20App/assets/snow.png";
   break;


        case 'Mist':
          weatherimg.src ="https://raw.githubusercontent.com/CodeTraversal/JavaScript-Projects/a45b12bc716fea3b53c458d2b712e73ef1f5dcfa/Weather%20App/assets/mist.png";
         break;

         default:
    weatherimg.src = "https://raw.githubusercontent.com/CodeTraversal/JavaScript-Projects/a45b12bc716fea3b53c458d2b712e73ef1f5dcfa/Weather%20App/assets/cloud.png";



}




 






  }
searchbtn.addEventListener('click',() =>{
    checkWeather(inputbox.value);
});
  
