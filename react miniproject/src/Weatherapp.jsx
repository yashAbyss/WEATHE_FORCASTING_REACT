import SearchBox from "./searchbox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
 const [weatherInfo, setWeatherInfo] = useState({
        city :"Delhi",
        weather:"overcast clouds",
        pressure:1004,
        feelslike:24.84,
        temp:27.51,
        tempmin:27.51,
        tempmax:27.51,
        humidity:47,
        wind:3.41,
    });

let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);

};


    return (
        <div style={{textAlign:"center"}} className="weatheruse">
            <h1>Weather Forcast</h1>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo}/>
        </div>
    );
}
