const card = document.getElementById('pokemon-card');
const img = document.getElementById('pokemon-img');
const nameEl = document.getElementById('pokemon-name');
const btn = document.getElementById('generate-btn');

async function getRandomPokemon() {
  const id = Math.floor(Math.random() * 898) + 1; // 1-898
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await res.json();
  return {
    name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
    img: data.sprites.other['official-artwork'].front_default || data.sprites.front_default
  };
}

async function showRandomPokemon() {
  nameEl.textContent = 'Cargando...';
  img.src = '';
  const pokemon = await getRandomPokemon();
  nameEl.textContent = pokemon.name;
  img.src = pokemon.img;
  img.alt = pokemon.name;
}

btn.addEventListener('click', showRandomPokemon);
window.addEventListener('DOMContentLoaded', showRandomPokemon);
