import React, { useEffect, useState } from "react";
import Section from "../components/Section";
import List from "../components/List";
import ListItem from "../components/ListItem";
import { getPokemonIdFromUrl } from "../utils/getPokemonIdFromUrl";

const SPRITE_BASE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

// Valores de filtro: "all", 1, 2, 3, 4
function PokemonListPage() {
  const [pokemons, setPokemons] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPokemons() {
      setLoading(true);
      setError("");

      try {
        let dataPokemons = [];

        if (activeFilter === "all") {
          // Lista geral
          const response = await fetch(
            "https://pokeapi.co/api/v2/pokemon?limit=151"
          );
          const data = await response.json();
          dataPokemons = data.results.map((p) => ({
            name: p.name,
            url: p.url,
          }));
        } else {
          // De acordo com o PDF, usando /type/{id}
          const response = await fetch(
            `https://pokeapi.co/api/v2/type/${activeFilter}`
          );
          const data = await response.json();
          dataPokemons = data.pokemon.map((p) => ({
            name: p.pokemon.name,
            url: p.pokemon.url,
          }));
        }

        const mapped = dataPokemons.map((pokemon) => {
          const id = getPokemonIdFromUrl(pokemon.url);
          return {
            id,
            name: pokemon.name,
            imageUrl: `${SPRITE_BASE_URL}/${id}.png`,
          };
        });

        setPokemons(mapped);
      } catch (err) {
        console.error(err);
        setError("Erro ao carregar pokémons. Tente novamente.");
      } finally {
        setLoading(false);
      }
    }

    fetchPokemons();
  }, [activeFilter]);

  return (
    <Section title="Lista de Pokémons">
      <div className="filters">
        <button
          className={`filter-button ${
            activeFilter === "all" ? "active" : ""
          }`}
          onClick={() => setActiveFilter("all")}
        >
          All
        </button>
        <button
          className={`filter-button ${
            activeFilter === 1 ? "active" : ""
          }`}
          onClick={() => setActiveFilter(1)}
        >
          First generation
        </button>
        <button
          className={`filter-button ${
            activeFilter === 2 ? "active" : ""
          }`}
          onClick={() => setActiveFilter(2)}
        >
          Second generation
        </button>
        <button
          className={`filter-button ${
            activeFilter === 3 ? "active" : ""
          }`}
          onClick={() => setActiveFilter(3)}
        >
          Third generation
        </button>
        <button
          className={`filter-button ${
            activeFilter === 4 ? "active" : ""
          }`}
          onClick={() => setActiveFilter(4)}
        >
          Fourth generation
        </button>
      </div>

      {loading && <p>Carregando...</p>}
      {error && <p className="error">{error}</p>}

      <List>
        {pokemons.map((pokemon) => (
          <ListItem
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            imageUrl={pokemon.imageUrl}
          />
        ))}
      </List>
    </Section>
  );
}

export default PokemonListPage;
