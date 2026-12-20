import convert from "https://cdn.jsdelivr.net/npm/convert@8/+esm";

// pokedex
const pokemonContainer = document.getElementById("pokemon-container");
const overlay = document.getElementById("overlay");

function formatNumber(num) {
    return num.toString().padStart(4, "0");
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const mrMimeArray = ["mr-mime", "mr-rime"];
const farfetchdArray = ["farfetchd", "sirfetchd"];
const needHyphenArray = ["ho-oh", "porygon-z", "wo-chien", "chien-pao", "ting-lu", "chi-yu"];
const needSpaceArray = ["tapu-koko", "tapu-lele", "tapu-bulu", "tapu-fini", "great-tusk", "scream-tail", "brute-bonnet", "flutter-mane", "slither-wing", "sandy-shocks", "iron-treads", "iron-bundle", "iron-hands", "iron-jugulis", "iron-moth", "iron-thorns", "roaring-moon", "iron-valiant", "walking-wake", "iron-leaves", "gouging-fire", "raging-bolt", "iron-boulder", "iron-crown"];

async function getPokemon(i) {
    const [pokemonResponse, speciesResponse] = await Promise.all([
        fetch(`https://pokeapi.co/api/v2/pokemon/${i}`),
        fetch(`https://pokeapi.co/api/v2/pokemon-species/${i}`)
    ]);

    const pokemon = await pokemonResponse.json();
    const species = await speciesResponse.json();

    const pokemonDiv = document.createElement("div");
    pokemonDiv.className = "pokemon";

    const pokemonImg = document.createElement("img");
    pokemonImg.src = pokemon.sprites.other["official-artwork"].front_default;

    const pokemonName = document.createElement("h2");
    const pokemonNumber = document.createElement("p");
    const pokemonTypes = document.createElement("p");

    if (i == 29) { // need to hard code this and other similar names otherwise it'll appear as Nidoran-f
        pokemonName.textContent = "Nidoran♀";
    } else if (i == 32) {
        pokemonName.textContent = "Nidoran♂";
    } else if (i == 439) {
        pokemonName.textContent = "Mime Jr.";
    } else if (i == 669) {
        pokemonName.textContent = "Flabébé";
    } else if (i == 772) {
        pokemonName.textContent = "Type: Null";
    } else if (mrMimeArray.includes(species.name)) {
        pokemonName.textContent = species.name.charAt(0).toUpperCase() + species.name.split("-")[0].slice(1) + ". " + species.name.split("-")[1].charAt(0).toUpperCase() + species.name.split("-")[1].slice(1);
    } else if (farfetchdArray.includes(species.name)) {
        pokemonName.textContent = species.name.charAt(0).toUpperCase() + species.name.split("d")[0].slice(1) + "'d";
    } else if (needHyphenArray.includes(species.name)) {
        pokemonName.textContent = species.name.charAt(0).toUpperCase() + species.name.split("-")[0].slice(1) + "-" + species.name.split("-")[1].charAt(0).toUpperCase() + species.name.split("-")[1].slice(1);
    } else if (needSpaceArray.includes(species.name)) {
        pokemonName.textContent = species.name.charAt(0).toUpperCase() + species.name.split("-")[0].slice(1) + " " + species.name.split("-")[1].charAt(0).toUpperCase() + species.name.split("-")[1].slice(1);
    } else {
        pokemonName.textContent = species.name.charAt(0).toUpperCase() + species.name.slice(1);
    }

    pokemonNumber.textContent = "#" + formatNumber(pokemon.id);

    pokemonTypes.textContent = pokemon.types
        .map(type =>
            type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)
        )
        .join("/");

    pokemonDiv.appendChild(pokemonImg);
    pokemonDiv.appendChild(pokemonName);
    pokemonDiv.appendChild(pokemonNumber);
    pokemonDiv.appendChild(pokemonTypes);

    pokemonDiv.addEventListener("click", function() {
        document.getElementById("panel-image").src = pokemonImg.src;
        document.getElementById("panel-name").textContent = pokemonName.textContent;
        document.getElementById("panel-number").textContent = "National Dex Number: " + pokemonNumber.textContent;
        document.getElementById("panel-types").textContent = "Type(s): " + pokemonTypes.textContent;
        document.getElementById("panel-gen").textContent = "Generation introduced: " + species.generation.name.split("-")[0].charAt(0).toUpperCase() + species.generation.name.split("-")[0].slice(1) + " " + species.generation.name.split("-")[1].toUpperCase();
        document.getElementById("panel-height").textContent = "Height: " + pokemon.height/10 + " m / " + Math.floor((convert(pokemon.height/10, "meters").to("inches"))/12) + "'" + Math.floor((convert(pokemon.height/10, "meters").to("inches"))%12) + '"';
        document.getElementById("panel-weight").textContent = "Weight: " + pokemon.weight/10 + " kg / " + Math.round((convert(pokemon.weight / 10, "kilograms").to("pounds") + Number.EPSILON) * 100)/100 + " lbs";

        overlay.classList.add("open");
    });

    return pokemonDiv;
}

const waitingText = document.getElementById("waiting-text");

const loadingMessages = ["Please wait for all Pokémon to load.", "Please wait for all Pokémon to load..", "Please wait for all Pokémon to load..."];

let waitingIndex = 0;
let waitingAnimation;

function animateWaitingText() {
    if (!waitingText) {
        return;
    }

    waitingText.textContent = loadingMessages[waitingIndex];
    const delay = waitingIndex === 2 ? 666 : 333;
    waitingIndex++;
    if (waitingIndex >= loadingMessages.length) {
        waitingIndex = 0;
    }

    waitingAnimation = setTimeout(animateWaitingText, delay);
}

if (waitingText) {
    animateWaitingText();
}

let pokemonLoaded = false;
let pokemonSearchData = [];
let fuse;

async function loadPokemon() {
    const batchSize = 25;
    const fragment = document.createDocumentFragment();

    for (let start = 1; start < 1026; start += batchSize) {
        const end = Math.min(start + batchSize, 1027);
        const promises = [];

        for (let i = start; i < end; i++) {
            promises.push(getPokemon(i));
        }

        const pokemonDivs = await Promise.all(promises);

        for (const pokemonDiv of pokemonDivs) {
            fragment.appendChild(pokemonDiv);

            const name = pokemonDiv.querySelector("h2").textContent;

            pokemonSearchData.push({
                name: name,
                element: pokemonDiv
            });
        }
    }

    clearTimeout(waitingAnimation);
    pokemonContainer.appendChild(fragment);

    if (waitingText) {
        waitingText.remove();
    }

    fuse = new Fuse(pokemonSearchData, {
        keys: ["name"],
        threshold: 0.1,
        ignoreLocation: true
    });

    document.getElementById("pokemonSearch").style.display = "block";

    pokemonLoaded = true;
}

const searchBar = document.getElementById("searchBar");

if (searchBar) {
    searchBar.addEventListener("input", function () {
        const query = searchBar.value.trim();
        const noResults = document.getElementById("noResults");

        if (query === "") {
            for (const pokemon of pokemonSearchData) {
                pokemon.element.style.display = "";
            }

            noResults.style.display = "none";

            return;
        }

        const results = fuse.search(query);

        const matchingPokemon = new Set(
            results.map(result => result.item.element)
        );

        for (const pokemon of pokemonSearchData) {
            if (matchingPokemon.has(pokemon.element)) {
                pokemon.element.style.display = "";
            } else {
                pokemon.element.style.display = "none";
            }
        }

        if (results.length === 0) {
            noResults.style.display = "block";
        } else {
            noResults.style.display = "none";
        }
    });
}

function loadPokemonSlider() {
    for (let i = 0; i < 10; i++) {
        let randomPkmn = getRandomInt(1, 1025);
        fetch(`https://pokeapi.co/api/v2/pokemon/${randomPkmn}`)
            .then((response) => response.json())
            .then((pokemon) => {
                const pkmnImg = pokemon['sprites']['other']['official-artwork']['front_default'];
                swiper.appendSlide(`<div class="swiper-slide"><img src=${pkmnImg}></div>`);
            });
    }
}

// fakemon
async function createFakemon() {
    const fakemonName = document.getElementById('fakemonName').value;

    const firstTypeCheck = document.getElementById("firstType").value;
    const secondTypeCheck = document.getElementById("secondType").value;

    if (firstTypeCheck === secondTypeCheck) {
        alert("Please select two different types.");
        return;
    }

    // Get existing Fakémon
    const result = await fetch('/fakemons');
    const fakemons = await result.json();

    // Check if name already exists
    const nameExists = fakemons.some((fakemon) =>
        fakemon.fakemon_name?.toLowerCase() === fakemonName.toLowerCase()
    );

    if (nameExists) {
        alert("A Fakémon with that name already exists.");
        return;
    }

    await fetch(`/fakemon`, {
        method: 'POST',
        body: JSON.stringify({
            fakemon_name: `${fakemonName.charAt(0).toUpperCase()}${fakemonName.slice(1)}`,
            fakemon_type1: `${document.getElementById('firstType').value.charAt(0).toUpperCase()}${document.getElementById('firstType').value.slice(1)}`,
            fakemon_type2: `${document.getElementById('secondType').value.charAt(0).toUpperCase()}${document.getElementById('secondType').value.slice(1)}`,
            creator_initials: `${document.getElementById('creatorInitials').value.toUpperCase()}`,
        }),
        headers: {
            'content-type': 'application/json',
        },
    }).then((result) => result.json());

    await loadFakemons();
}

async function loadFakemons() {
    const tableContainer = document.getElementById("table-container");
    await fetch('/fakemons')
        .then((result) => result.json())
        .then((resultJson) => {
            console.log(`Result JSON`, resultJson);

            const table = document.createElement('table');
            table.setAttribute('id', 'fakemonInfoTable');
            const tableRow = document.createElement('tr');

            const tableHeadingFakemonName = document.createElement('th');
            tableHeadingFakemonName.innerHTML = 'Fakémon Name';

            const tableHeadingFirstType = document.createElement('th');
            tableHeadingFirstType.innerHTML = 'First Type';

            const tableHeadingSecondType = document.createElement('th');
            tableHeadingSecondType.innerHTML = 'Second Type';

            const tableHeadingCreatorInitials = document.createElement('th');
            tableHeadingCreatorInitials.innerHTML = 'Creator';

            tableRow.appendChild(tableHeadingFakemonName);
            tableRow.appendChild(tableHeadingFirstType);
            tableRow.appendChild(tableHeadingSecondType);
            tableRow.appendChild(tableHeadingCreatorInitials);

            table.appendChild(tableRow);

            resultJson.forEach((fakemon) => {
                const fakemonTableRow = document.createElement('tr');
                const fakemonTableFakemonName = document.createElement('td');
                const fakemonTableFirstType = document.createElement('td');
                const fakemonTableSecondType = document.createElement('td');
                const fakemonTableCreatorInitials = document.createElement('td');

                fakemonTableFakemonName.innerHTML = fakemon['fakemon_name'];
                fakemonTableFirstType.innerHTML = fakemon['fakemon_type1'];
                fakemonTableSecondType.innerHTML = fakemon['fakemon_type2'];
                fakemonTableCreatorInitials.innerHTML = fakemon['creator_initials'];

                fakemonTableRow.appendChild(fakemonTableFakemonName);
                fakemonTableRow.appendChild(fakemonTableFirstType);
                fakemonTableRow.appendChild(fakemonTableSecondType);
                fakemonTableRow.appendChild(fakemonTableCreatorInitials);

                table.appendChild(fakemonTableRow);
            });

            const preExistingTable = document.getElementById('fakemonInfoTable');
                if (preExistingTable) {
                    preExistingTable.remove();
                }

            tableContainer.appendChild(table);
        });
}

window.createFakemon = createFakemon;
window.addEventListener("DOMContentLoaded", function () {
    if (pokemonContainer) {
        loadPokemon();
    }
    if (document.getElementById("table-container")) {
        loadFakemons();
    }
    if (document.querySelector(".swiper")) {
        loadPokemonSlider();
    }
});

if (overlay) {
    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) {
            overlay.classList.remove("open");
        }
    });
}

window.addEventListener("scroll", function () {
    const backToTop = document.getElementById("backToTop");

    if (!pokemonLoaded) {
        return;
    }

    if (window.scrollY >= 150) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});