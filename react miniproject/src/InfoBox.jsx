import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './infobox.css';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';


export default function InfoBox({info}) {
    const INIT_IMG ="https://images.unsplash.com/photo-1601134467661-3d775b999c8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
       

const HOT_URL = "https://images.unsplash.com/photo-1561473880-3b8b12de0a71?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvdCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
const RAINY_URL = "https://images.unsplash.com/photo-1718917911088-23f5d4b0bacc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
const COLD_URL = "https://images.unsplash.com/photo-1612119276551-be9efb8ea36a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";




    return(
        <div className="InfoBox">
        <div className="cardcontainer">
        <Card sx={{ width: 750, height: 600, borderRadius: 3, boxShadow: 4   }}>
        <CardMedia
        sx={{ height: 250,
          objectFit:"cover"
         }}
        image={
            info.humidity > 80 ?
            RAINY_URL :
            info.temp > 25 ?
            HOT_URL :
            COLD_URL
        }

        title=" Weather Image"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
      
          {
            info.humidity > 80 ? (
             <ThunderstormIcon/> 
             ) : info.temp > 15 ? ( 
             <WbSunnyIcon/>
             ):( 
            <SevereColdIcon/>
        )}
<br />
<br />
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         <div><b>Temperature</b> = {info.temp}&deg;C</div>
<br />
         <div><b>Humidity</b> = {info.humidity}%</div>
<br />
         <div><b>Wind</b> = {info.wind}(km/h)</div>
<br />
         <div><b>Max-Temp</b> = {info.tempmax}&deg;C</div>
 <br />
         <div><b>Min-Temp</b> = {info.tempmin}&deg;C</div>
<br />
         <div><b>Pressure</b> = {info.pressure}(mb)</div>

        <p> The weather can be described as "<i>{info.weather}</i>" feels like {info.feelslike}&deg;C </p>
        
        </Typography>
      </CardContent>
    </Card>
    </div> 
        </div>
    );
};