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
// affiche le carousel
    afficheDaily(data.daily)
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

//role : recuperer les info de l'api et les interpoler dans notre template
//parametre : daily qui correspont au temp de la semaine
//return : aucun

function afficheDaily(daily) {
    // daily est un objet avec des clé temp_2m_max, weather_code et time il faut a chaque fois que je prenne la meme position dans les tableau pour afficher les petites cartes de demain apres dm1 etc...
    let div = document.querySelector(".carousel-daily-container")
    //pour chaque element des tableaux:
    for(let i=0; i<=6; i++){
        //je reconstruit le bout de template
        //je l'injecte dans la div
        let template =`<div class="dayly-weather">
                    <h4>$daily.time[i]}</h4>
                    <div class="minipicto minipicto-${weatherAnalysis(daily.weather_code[i])}"></div>
                    <h3 class="tmax">${daily.temperature_2m_max[i]}°C</h3>
                    <h3 class="tmin">${daily.temperature_2m_min[i]}°C</h3>  
                </div>`
                // j'affiche chaque petite carte dans la bonne div
                div.innerHTML += template
    }

}
/*
<div class="dayly-weather">
                    <h4></h4>
                    <div class="minipicto minipicto-sun"></div>
                    <h3 class="tmax">24°C</h3>
                    <h3 class="tmin">14°C</h3>  
                </div>
}
                */