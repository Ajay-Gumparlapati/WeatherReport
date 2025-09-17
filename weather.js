function getWeatherByCity(){
    let city=document.getElementById("city")
    showWeather(city.value)
}
async function showWeather(city) {
   const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '38e608c844msh9675322d667dec2p119da8jsn48c856bcc1a3',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
    const res = await fetch(url, options);
    if(!res){
throw new Error("Please enter valid city")
    }
    const result=await res.json()
	getData(result)
} catch (error) {
	console.error(error);
}
}
function getData(result){
let item=document.getElementById("main")
item.innerHTML=
`
<h2>City : ${result.name}</h2>
<p>Temperature : ${result.main.temp}</p>
<p>Humidity : ${result.main.humidity}</p>
<p>Pressure : ${result.main.pressure}</p>


`
}