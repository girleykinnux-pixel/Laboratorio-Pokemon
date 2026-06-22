let currentPokemon = null;

const pokemonInput = document.getElementById('pokemon-input');
const btnSearch = document.getElementById('btn-search');
const searchResultSection = document.getElementById('search-result');
const pokemonInfoDiv = document.getElementById('pokemon-info');
const btnFavorite = document.getElementById('btn-favorite');
const favoritosContainer = document.getElementById('favoritos');

btnSearch.addEventListener('click', searchPokemon);
btnFavorite.addEventListener('click', saveFavorite);

document.addEventListener('DOMContentLoaded', updateFavoritesList);

function searchPokemon() {
    const pokemonName = pokemonInput.value.trim().toLowerCase();

    if (!pokemonName) {
        alert("Por favor, escribe el nombre de un Pokémon.");
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Pokémon no encontrado');
            }
            return response.json();
        })
        .then(data => {
            currentPokemon = {
                name: data.name,
                image: data.sprites.front_default
            };

            pokemonInfoDiv.innerHTML = `
                <img src="${currentPokemon.image}" alt="${currentPokemon.name}">
                <h3>${currentPokemon.name}</h3>
            `;
            
            searchResultSection.classList.remove('hidden');
        })
        .catch(error => {
            console.error(error);
            alert("Pokémon no encontrado.");
            searchResultSection.classList.add('hidden');
            currentPokemon = null;
        });
}

function saveFavorite() {
    if (!currentPokemon) return;

    let favorites = JSON.parse(localStorage.getItem('pokemonFavorites')) || [];

    const isAlreadyFavorite = favorites.some(fav => fav.name === currentPokemon.name);

    if (!isAlreadyFavorite) {
        favorites.push(currentPokemon);
        localStorage.setItem('pokemonFavorites', JSON.stringify(favorites));
        updateFavoritesList();
    } else {
        alert(`${currentPokemon.name} ya está en tus favoritos.`);
    }
}

function updateFavoritesList() {
    const favorites = JSON.parse(localStorage.getItem('pokemonFavorites')) || [];
    favoritosContainer.innerHTML = '';

    favorites.forEach(pokemon => {
        const favCard = document.createElement('div');
        favCard.classList.add('fav-item');
        favCard.innerHTML = `
            <img src="${pokemon.image}" alt="${pokemon.name}">
            <p>${pokemon.name}</p>
        `;
        favoritosContainer.appendChild(favCard);
    });
}