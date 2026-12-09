let dateTime = document.querySelector(".datetime")
// je demande à ma machine la date du jour et l'heure
let D = new Date()
let date = D.toLocaleDateString()
let heure = D.toLocaleTimeString()

dateTime.innerHTML =`<h2>${date}</h2>
        <h3>${heure}</h3>`

// on va aller interoger l'API:        
let url ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,weather_code"

fetch(url)
.then(rep=>{return rep.json()})
.then(data=>{
    console.log(data)
    afficheToday(data.current)
//    change le back du body
    afficheBack(data.current.weather_code)
})

// ROLE : affiche le temp qu'il fait aujourd'hui
// parametre : un objet, curretn , qui contient les info du temp qu'il fait
// retour : rien

function afficheToday(current) {
    //je recup la div qui a la classe css curent
    let div = document.querySelector(".current")
    // je construit mon petit bout de template
    let template = `<div class="picto-weather picto-${weatherAnalysis(current.weather_code)}"></div>
                <p class="tmax">${current.temperature_2m}</p>`
    // j'injecte le template dans la div
    div.innerHTML = template
}

// role : donner la bonne classe css au body en fonction qu'il fait actuellement
// parametre : code , le code du temp qu'il fait
// returen : rien

function afficheBack(code) {
     //je reconstruit le nom de la class CSS
     let classeCSS = `bg-weather-${weatherAnalysis(code)}`
     //je la donne au body
     document.querySelector("body").classList.add(classeCSS)
}

// role : faire corespondre des nombre de l'api à nos image css
//parametre : code qui correspont au apres tiret de css
// return : aucun

function weatherAnalysis(code){
	
	if(code == 0){
		// clear sky
		return "sun"
	}else if(code >=1 && code < 45 ){
		// partialy cloudy
		return "suncloud"
	}else if(code >=45 && code < 61){
		// foggy & cloudy
		return "cloud"
	}else if((code >=61 && code < 71) ||(code >=80 && code < 85) ){
		// Rainy
		return "rain"
	}else if((code >=71 && code < 77) || (code>= 85 && code<95 )){
		// snow
		return "snow"
	}else if(code>95){
		// thunder
		return "thunder"
	}else{
		return "coucou"
	}
}


        // le parametre url est l'adresse de l'api , fournie dans la documentation de l'api
// le parametre options est facultatif
//fetch(url,options)
//.then(rep=> {
		// pour info mais ce n'est pas important : l'api répond un objet RESPONSE et javascript le transforme en un format d'objet lisible et exploitable, celui que l'on connait "clé" : "valeur"
//		return rep.json()
//)}
//.then(data=>{
//		// ici j'ai access a la donnée envoyée par l'api 
//		// on peut deja l'afficher en console pour regarder cet objet !
//		console.log(data)
//)}


//navigator.geolocation.getCurrentPosition((position) => {
//  const coords = position.coords;
//
//  const json = coords.toJSON();
//  console.log(json); // A plain object
//  console.log(typeof json); // "object"
//  console.log(json.latitude); // Same value as coords.latitude
//});