import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [page, setPage] = useState("Accueil");

  const tabs = ["Accueil", "Publications", "Classement", "Familles", "Profil"];

  return (
    <div className="app">
      <header>
        <div className="logo">UP<span>LY</span></div>
        <div className="avatar">U</div>
      </header>

      <main>
        <p className="welcome">BIENVENUE SUR UPLY</p>
        <h1>Chaque action<br />compte.</h1>

        <section className="score">
          <p>TON UPSCORE</p>
          <div className="points">0 <span>UP</span></div>
          <div className="progress"><div /></div>
          <small>Ton aventure commence ici.</small>
        </section>

        <button className="add" onClick={() => alert("Bientôt : déclarer une activité !")}>
          + Ajouter une activité
        </button>

        <h2>Découvrir UPLY</h2>

        <div className="cards">
          {tabs.map(tab => (
            <button
              className={page === tab ? "selected" : ""}
              key={tab}
              onClick={() => setPage(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <section className="content">
          <p className="welcome">{page.toUpperCase()}</p>
          <h2>{page === "Accueil" ? "Ton espace personnel" : page}</h2>
          <p>Bienvenue dans l'univers UPLY.</p>
          <small>La communauté commence ici.</small>
        </section>
      </main>

      <footer>UPLY · Chaque action compte.</footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
