import React from "react";
import { Link } from "react-router-dom";

function ListItem({ id, name, imageUrl }) {
  const formattedId = `#${String(id).padStart(3, "0")}`;

  return (
    <Link to={`/pokemon/${id}`} className="pokemon-card">
      <div className="pokemon-card-image">
        <img src={imageUrl} alt={name} />
      </div>
      <div className="pokemon-card-info">
        <span className="pokemon-name">{name}</span>
        <span className="pokemon-id">{formattedId}</span>
      </div>
    </Link>
  );
}

export default ListItem;
