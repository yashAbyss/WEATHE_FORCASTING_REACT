import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './searchbox.css';   
import { useState } from 'react';




export default function SearchBox({updateInfo}) {
    let [city,setCity]= useState("");
    let [error,setError]= useState(false);
 const API_URL= "https://api.openweathermap.org/data/2.5/weather";
 const API_KEY= "e282778e730c7b649650b43266a5391e";


let getWeatherInfo=async()=>{
    try {
   let response= await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
   let jsonResponse= await response.json();
   console.log(jsonResponse);

   let result={
    city:city,
    feelslike:jsonResponse.main.feels_like,
    temp:jsonResponse.main.temp,
    tempmin:jsonResponse.main.temp_min,
    tempmax:jsonResponse.main.temp_max,
    humidity:jsonResponse.main.humidity,
    pressure:jsonResponse.main.pressure,
    wind:jsonResponse.wind.speed,  
    weather:jsonResponse.weather[0].description,

   } ;
   console.log(result);
   return result;
}catch(err){

  throw err;

}



};




let handleChange=(evt)=>{
    setCity(evt.target.value);
};

let handleSubmit= async (evt) => {
    try {
    evt.preventDefault();
    console.log(city);
    setCity("");
   let newInfo= await
    getWeatherInfo();
   updateInfo(newInfo);
    }catch(err){
    setError(true);
    }
};

    return(
        <div className='searchbox'>
            <form onSubmit={handleSubmit} className='formcontainer'>
                <TextField id="city" label="City Name " variant="outlined" required
                 value={city}
                 onChange={handleChange}
                 />
                 <br />
                 <br />
                  <Button variant="contained" type="submit">Search</Button>

                    {error && <p style={{color:"red"}}>No such place exist in API</p>}
            </form>
        </div>

    );
}
