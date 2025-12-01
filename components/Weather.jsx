import React, { useState } from 'react';
import axios from 'axios';

function Weather() {

  const [city,setCity]=useState("");
  const[weather,setWeather]=useState("");
  const[temp,setTemp]=useState("");
  const[desc,setDesc]=useState("");
  function handlecity(evt){
    setCity(evt.target.value);
  }
  function getweather(){
    var WeatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=75f8c72fdd86d73e3534eb7d02578722`)
    
    WeatherData.then(function(success){
      console.log(success.data);
      setWeather(success.data.weather[0].main);
      setDesc(success.data.weather[0].description);
      setTemp(success.data.main.temp);
    })
  }
  return (
    <div className="bg-black p-20 " >
    <div className="bg-green-400 p-10 rounded-md" >
    <h1 className="text-2xl font-medium">Weather Report</h1>
    <p>I can give you Weather report about your city !</p>
    <input onChange={handlecity} type="text" className="mt-2 border border-black rounded-md p-1 outline-none block" placeholder="Enter Your City Name"></input>
    <button onClick={getweather} className="bg-black text-white mt-2  p-2 rounded-md" >Get Report</button>


    <div className="mt-2">
      <h1><b>Weather :</b>{weather}</h1>
      <h1><b>Temperature :</b>{temp}</h1>
      <h1><b>Description :</b>{desc}</h1>
    </div>

    </div>

    </div>
  )
}

export default Weather;