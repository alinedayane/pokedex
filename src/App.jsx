import React from "react";
import { Routes, Route } from "react-router-dom";
import { useTheme } from "./hooks/useTheme";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PokemonListPage from "./pages/PokemonListPage";
import PokemonDetailPage from "./pages/PokemonDetailPage";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app app-${theme}`}>
      <Header onToggleTheme={toggleTheme} currentTheme={theme} />
      <Routes>
        <Route path="/" element={<PokemonListPage />} />
        <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
