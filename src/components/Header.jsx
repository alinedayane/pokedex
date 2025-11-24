import React from "react";
import { Link } from "react-router-dom";

function Header({ onToggleTheme, currentTheme }) {
  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="logo">
          <span role="img" aria-label="pokeball">
            🔴
          </span>{" "}
          Pokedex
        </Link>
      </div>

      <div className="header-right">
        {/* Link para seu currículo */}
        <a
          href="https://seu-curriculo-exemplo.com"
          target="_blank"
          rel="noreferrer"
          className="header-link"
        >
          Meu currículo
        </a>

        {/* Botão de tema */}
        <button className="theme-button" onClick={onToggleTheme}>
          Tema: {currentTheme === "light" ? "Claro" : "Escuro"}
        </button>
      </div>
    </header>
  );
}

export default Header;
