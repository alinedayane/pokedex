import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const SPRITE_BASE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

function PokemonDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPokemon() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${id}`
        );
        if (!response.ok) {
          throw new Error("Pokemon não encontrado");
        }
        const data = await response.json();
        setPokemon(data);
      } catch (err) {
        console.error(err);
        setError("Erro ao carregar detalhes do Pokémon.");
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [id]);

  if (loading) return <p className="detail-loading">Carregando...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!pokemon) return null;

  const formattedId = `#${String(pokemon.id).padStart(3, "0")}`;
  const heightMeters = pokemon.height / 10; // altura em m
  const weightKg = pokemon.weight / 10; // peso em kg

  return (
    <div className="detail-page">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Voltar para lista
      </button>

      <div className="detail-card">
        <div className="detail-image">
          <img src={`${SPRITE_BASE_URL}/${pokemon.id}.png`} alt={pokemon.name} />
        </div>

        <div className="detail-info">
          <h1 className="detail-title">
            {pokemon.name} <span className="detail-id">{formattedId}</span>
          </h1>

          <div className="detail-row">
            <strong>Height:</strong> {heightMeters.toFixed(1)} m
          </div>

          <div className="detail-row">
            <strong>Weight:</strong> {weightKg.toFixed(1)} kg
          </div>

          <div className="detail-row">
            <strong>Type:</strong>{" "}
            {pokemon.types.map((t) => (
              <span key={t.slot} className={`type-badge type-${t.type.name}`}>
                {t.type.name}
              </span>
            ))}
          </div>

          <div className="detail-row">
            <strong>Abilities:</strong>{" "}
            {pokemon.abilities
              .map((a) => a.ability.name)
              .join(", ")}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PokemonDetailPage;
