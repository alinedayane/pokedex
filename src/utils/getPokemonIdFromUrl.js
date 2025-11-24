export function getPokemonIdFromUrl(url) {
  // Ex.: "https://pokeapi.co/api/v2/pokemon/1/"
  const match = url.match(/\/pokemon\/(\d+)\//);
  return match ? match[1] : null;
}
