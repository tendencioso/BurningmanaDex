// js/pokemon/pokemonApi.js
const TCGDEX_BASE_URL = 'https://api.tcgdex.net/v2';

function formatTcgdexImage(baseUrl, quality = 'low') {
  if (!baseUrl) return null;
  return `${baseUrl}/${quality}.webp`;
}

// 1. Pesquisar cartas no TCGdex
export async function searchPokemonCards(query, lang = 'en') {
  if (!query || !query.trim()) return [];

  const url = `${TCGDEX_BASE_URL}/${lang}/cards?name=${encodeURIComponent(query.trim())}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Erro ao pesquisar no TCGdex: ${response.status}`);

  const data = await response.json();
  return data.map((card) => ({
    id: card.id,
    localId: card.localId,
    name: card.name,
    imageSmall: formatTcgdexImage(card.image, 'low'),
    imageLarge: formatTcgdexImage(card.image, 'high'),
  }));
}

// 2. Obter detalhes e guardar na cache do Supabase
export async function getAndCachePokemonCard(supabaseClient, cardId, lang = 'en') {
  const { data: cached } = await supabaseClient
    .from('pokemon_cards_cache')
    .select('*')
    .eq('card_id', cardId)
    .maybeSingle();

  if (cached) return cached;

  const response = await fetch(`${TCGDEX_BASE_URL}/${lang}/cards/${encodeURIComponent(cardId)}`);
  if (!response.ok) throw new Error(`Carta não encontrada: ${cardId}`);

  const card = await response.json();
  const cardmarketPrice = card.pricing?.cardmarket?.trend ?? card.pricing?.cardmarket?.avg ?? null;

  const newCacheRecord = {
    card_id: card.id,
    name: card.name,
    set_id: card.set?.id ?? 'unknown',
    set_name: card.set?.name ?? 'Unknown Set',
    number: card.localId ?? '',
    rarity: card.rarity ?? null,
    supertype: card.category ?? null,
    types: card.types ?? [],
    national_pokedex_numbers: card.dexId ?? [],
    image_small: formatTcgdexImage(card.image, 'low'),
    image_large: formatTcgdexImage(card.image, 'high'),
    market_price: cardmarketPrice,
  };

  await supabaseClient
    .from('pokemon_cards_cache')
    .upsert(newCacheRecord, { onConflict: 'card_id' });

  return { ...newCacheRecord, variants: card.variants };
}
window.PokemonApi = {
  searchPokemonCards,
  getAndCachePokemonCard,
};
