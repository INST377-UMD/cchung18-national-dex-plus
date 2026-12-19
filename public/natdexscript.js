function getPokemon() {   
    let pokemonName = document.getElementById("pokemon").value;
    // document.getElementById("pokemonname").innerHTML = "Name: " + pokemonName;

    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`) // name, height, weight, and image
        .then((response) => response.json())
        .then((pokemon) => {
            console.log(pokemon);
            document.getElementById("pokemonname").innerHTML = "Name: " + pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].slice(1);
            document.getElementById("pokemonheight").innerHTML = "Height: " + pokemon['height']/10 + " m";
            document.getElementById("pokemonweight").innerHTML = "Weight: " + pokemon['weight']/10 + " kg";
            
            const pokemonimage = document.getElementById("pokemonimage");
            pokemonimage.src = pokemon['sprites']['other']['official-artwork']['front_default'];            
        });

    fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonName}`) // number and gen
        .then((response) => response.json())
        .then((pokemon) => {
            console.log(pokemon);
            document.getElementById("pokemonname").innerHTML = "Name: " + pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].slice(1);
            document.getElementById("pokemonnumber").innerHTML = "National Dex number: " + pokemon['id'];
            document.getElementById("pokemongen").innerHTML = "Generation introduced: " + pokemon['generation']['name'].split("-")[0].charAt(0).toUpperCase() + pokemon['generation']['name'].split("-")[0].slice(1) + " " + pokemon['generation']['name'].split("-")[1].toUpperCase();
        });
    return false;
}

function formatNumber(num) {
    return num.toString().padStart(4, "0");
}

const mrMimeArray = ["mr-mime", "mr-rime"];
const farfetchdArray = ["farfetchd", "sirfetchd"];
const needHyphenArray = ["ho-oh", "porygon-z", "wo-chien", "chien-pao", "ting-lu", "chi-yu"];
const needSpaceArray = ["tapu-koko", "tapu-lele", "tapu-bulu", "tapu-fini", "great-tusk", "scream-tail", "brute-bonnet", "flutter-mane", "slither-wing", "sandy-shocks", "iron-treads", "iron-bundle", "iron-hands", "iron-jugulis", "iron-moth", "iron-thorns", "roaring-moon", "iron-valiant", "walking-wake", "iron-leaves", "gouging-fire", "raging-bolt", "iron-boulder", "iron-crown"];

async function fillPokemon() {
    const pokemonContainer = document.getElementById("pokemon-container");
    for (let i = 1; i < 1026; i++) {
        const pokemonDiv = document.createElement('div');
        pokemonDiv.setAttribute("class", `pokemon`);
        const pokemonImg = document.createElement('img');
        pokemonImg.setAttribute("loading", `lazy`);
        const pokemonName = document.createElement('p');
        const pokemonNumber = document.createElement('p');
        const pokemonTypes = document.createElement('p');
        
        await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`) // height, weight, image, and types
            .then((response) => response.json())
            .then((pokemon) => {
                // console.log(pokemon);
                // pokemonName.textContent = pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].slice(1);
                pokemonImg.src = pokemon['sprites']['other']['official-artwork']['front_default'];
                if (pokemon['types'].length == 1) {
                    pokemonTypes.textContent = pokemon['types'][0]['type']['name'].charAt(0).toUpperCase() + pokemon['types'][0]['type']['name'].slice(1);
                } else if (pokemon['types'].length == 2) {
                    pokemonTypes.textContent = pokemon['types'][0]['type']['name'].charAt(0).toUpperCase() + pokemon['types'][0]['type']['name'].slice(1) + "/" + pokemon['types'][1]['type']['name'].charAt(0).toUpperCase() + pokemon['types'][1]['type']['name'].slice(1);
                }
            });

        await fetch(`https://pokeapi.co/api/v2/pokemon-species/${i}`) // name, number, and gen
            .then((response) => response.json())
            .then((pokemon) => {
                // console.log(pokemon);
                if (i == 29) {
                    pokemonName.textContent = "Nidoran♀" // need to hard code this and other similar names otherwise it'll appear as Nidoran-f
                } else if (i == 32) {
                    pokemonName.textContent = "Nidoran♂"
                } else if (i == 439) {
                    pokemonName.textContent = "Mime Jr."
                } else if (i == 669) {
                    pokemonName.textContent = "Flabébé"
                } else if (i == 772) {
                    pokemonName.textContent = "Type: Null"
                } else if (mrMimeArray.includes(pokemon['name'])) {
                    pokemonName.textContent = pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].split("-")[0].slice(1) + ". " + pokemon['name'].split("-")[1].charAt(0).toUpperCase() + pokemon['name'].split("-")[1].slice(1);
                } else if (farfetchdArray.includes(pokemon['name'])) {
                    pokemonName.textContent = pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].split("d")[0].slice(1) + "'d";
                } else if (needHyphenArray.includes(pokemon['name'])) {
                    pokemonName.textContent = pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].split("-")[0].slice(1) + "-" + pokemon['name'].split("-")[1].charAt(0).toUpperCase() + pokemon['name'].split("-")[1].slice(1);
                } else if (needSpaceArray.includes(pokemon['name'])) {
                    pokemonName.textContent = pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].split("-")[0].slice(1) + " " + pokemon['name'].split("-")[1].charAt(0).toUpperCase() + pokemon['name'].split("-")[1].slice(1);
                } else {
                    pokemonName.textContent = pokemon['name'].charAt(0).toUpperCase() + pokemon['name'].slice(1);
                }
                pokemonNumber.textContent = "#" + formatNumber(pokemon['id']);
            });
        
        pokemonDiv.appendChild(pokemonImg);
        pokemonDiv.appendChild(pokemonName);
        pokemonDiv.appendChild(pokemonNumber);
        pokemonDiv.appendChild(pokemonTypes);
        pokemonContainer.appendChild(pokemonDiv);
    }
}

window.onload = fillPokemon;