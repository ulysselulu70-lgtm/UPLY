
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [page, setPage] = useState("Accueil");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Activités", "Famille", "Classement", "Food"];

  const people = [
    { name: "Vous", color: "purple", avatar: "U" },
    { name: "Lucas", color: "orange", avatar: "L" },
    { name: "Emma", color: "pink", avatar: "E" },
    { name: "Noah", color: "orange", avatar: "N" },
    { name: "Chloé", color: "purple", avatar: "C" },
    { name: "Thomas", color: "pink", avatar: "T" }
  ];

  const activities = [
    { icon: "🏃", name: "12,5 km", points: "+900 UP" },
    { icon: "🏋️", name: "1h de sport", points: "+720 UP" },
    { icon: "🏠", name: "Tâches ménagères", points: "+320 UP" }
  ];

  const nav = [
    { name: "Accueil", icon: "⌂" },
    { name: "Communauté", icon: "♧" },
    { name: "Ajouter", icon: "+" },
    { name: "Messages", icon: "☏" },
    { name: "Profil", icon: "♙" }
  ];

  return (
    <div className="app">
      <header className="top">
        <div className="brand">
          <div className="brand-icon">U</div>
          <span>UPLY</span>
        </div>
        <div className="top-actions">
          <button>⌕</button>
          <button>☏</button>
        </div>
      </header>

      <main>
        <div className="categories">
          {categories.map(item => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="people">
          {people.map(person => (
            <div className="person" key={person.name}>
              <div className={`person-avatar ${person.color}`}>
                {person.avatar}
              </div>
              <span>{person.name}</span>
            </div>
          ))}
        </div>

        <section className="score-panel">
          <div className="score-label">YOUR UPscore</div>
          <div className="score-number">
            24 850 <span>UP</span>
          </div>
          <div className="score-change">▲ +420 UP cette semaine</div>
          <div className="score-emblem">U</div>
        </section>

        <section className="ranking">
          <div className="ranking-title">
            <span>🏆</span> Classement mondial
            <strong>#1 284 ›</strong>
          </div>
        </section>

        <div className="activities">
          {activities.map(activity => (
            <div className="activity" key={activity.name}>
              <div className="activity-icon">{activity.icon}</div>
              <strong>{activity.name}</strong>
              <span>{activity.points}</span>
            </div>
          ))}
        </div>

        <section className="progress-panel">
          <h3>▥ Ta progression</h3>
          <div className="progress-content">
            <div className="progress-circle">
              <strong>78%</strong>
            </div>
            <div className="goal">
              <span>Objectif hebdomadaire</span>
              <strong>6 200 / 8 000 UP</strong>
              <div className="progress-bar">
                <div />
              </div>
            </div>
          </div>
        </section>

        {page !== "Accueil" && (
          <section className="other-page">
            <p>{page.toUpperCase()}</p>
            <h2>{page}</h2>
            <span>Bienvenue dans l'univers UPLY.</span>
          </section>
        )}
      </main>

      <footer className="bottom-nav">
        {nav.map(item => (
          <button
            key={item.name}
            className={`${page === item.name ? "nav-active" : ""} ${
              item.name === "Ajouter" ? "nav-add" : ""
            }`}
            onClick={() => {
              if (item.name === "Ajouter") {
                alert("Déclaration d'activité bientôt disponible !");
              } else {
                setPage(item.name);
              }
            }}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.name !== "Ajouter" && <small>{item.name}</small>}
          </button>
        ))}
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
