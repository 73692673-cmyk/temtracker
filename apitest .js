const claveApi = '3f79ea5037134c41bfa124530262104';
const idioma = 'es';
const ciudad = 'Huancayo';
 
const apiClimaActual = `https://api.weatherapi.com/v1/current.json?q=${ciudad}&lang=${idioma}&key=${claveApi}`;
 
const response = await fetch(apiClimaActual);
let data = await response.json();
 
console.log(data);  