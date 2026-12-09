// js/pokemon/pokemonApp.js
import { searchPokemonCards, getAndCachePokemonCard } from './pokemonApi.js';

const btnMtg = document.getElementById('btn-game-mtg');
const btnPokemon = document.getElementById('btn-game-pokemon');
const pokemonView = document.getElementById('pokemon-view');

// Ajusta este seletor para o ID ou classe do container principal onde está o teu Magic
const mtgView = document.getElementById('mtg-view') || document.querySelector('main');

// 1. Lógica do Game Switcher
function switchGame(game) {
  if (game === 'mtg') {
    btnMtg.classList.add('active');
    btnPokemon.classList.remove('active');
    if (mtgView) mtgView.hidden = false;
    pokemonView.hidden = true;
  } else if (game === 'pokemon') {
    btnPokemon.classList.add('active');
    btnMtg.classList.remove('active');
    if (mtgView) mtgView.hidden = true;
    pokemonView.hidden = false;
  }
}

btnMtg?.addEventListener('click', () => switchGame('mtg'));
btnPokemon?.addEventListener('click', () => switchGame('pokemon'));

// 2. Abrir/Fechar painel de pesquisa Pokémon
const btnAddPokemon = document.getElementById('btn-pokemon-add-card');
const searchPanel = document.getElementById('pokemon-search-panel');
const searchInput = document.getElementById('pokemon-search-input');
const searchResults = document.getElementById('pokemon-search-results');

btnAddPokemon?.addEventListener('click', () => {
  searchPanel.hidden = !searchPanel.hidden;
  if (!searchPanel.hidden) searchInput.focus();
});

// 3. Pesquisa em tempo real no TCGdex (com debounce de 400ms para não fazer pedidos a cada letra)
let searchTimeout;
searchInput?.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  const query = e.target.value;

  searchTimeout = setTimeout(async () => {
    if (!query.trim()) {
      searchResults.innerHTML = '';
      return;
    }

    searchResults.innerHTML = '<p>A pesquisar no TCGdex...</p>';
    try {
      const cards = await searchPokemonCards(query);
      searchResults.innerHTML = cards.slice(0, 20).map(card => `
        <div class="pokemon-card-item" data-card-id="${card.id}">
          <img src="${card.imageSmall || ''}" alt="${card.name}" loading="lazy" />
          <p>${card.name} (#${card.localId})</p>
        </div>
      `).join('');
    } catch (err) {
      searchResults.innerHTML = '<p>Erro ao carregar cartas.</p>';
      console.error(err);
    }
  }, 400);
});
