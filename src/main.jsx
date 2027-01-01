
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [page, setPage] = useState("Accueil");
  const [group, setGroup] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [groups, setGroups] = useState([]);
  const [posts, setPosts] = useState([]);
  const [postText, setPostText] = useState("");
  const [groupName, setGroupName] = useState("");

  const go = name => {
    setPage(name);
    setGroup(null);
  };

  const createPost = () => {
    if (!postText.trim()) return;
    setPosts([{ text: postText, id: Date.now() }, ...posts]);
    setPostText("");
  };

  const createGroup = () => {
    if (!groupName.trim()) return;
    setGroups([...groups, { name: groupName, id: Date.now() }]);
    setGroupName("");
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, message]);
    setMessage("");
  };

  const nav = [
    ["Accueil", "⌂"],
    ["Communauté", "♧"],
    ["Ajouter", "+"],
    ["Messages", "✉"],
    ["Profil", "♙"]
  ];

  return (
    <div className="app">
      <header className="top">
        <div className="brand">
          <div className="brand-icon">U</div>
          <span>UPLY</span>
        </div>
        <button className="login-button" onClick={() => go("Connexion")}>
          Se connecter
        </button>
      </header>

      <main>
        {page === "Accueil" && (
          <>
            <p className="welcome">BIENVENUE SUR UPLY</p>
            <h1>Chaque action<br />compte.</h1>

            <section className="score-panel">
              <div className="score-label">TON UPSCORE</div>
              <div className="score-number">0 <span>UP</span></div>
              <div className="score-change">Ton aventure commence ici.</div>
            </section>

            <button className="add" onClick={() => go("Activités")}>
              + Ajouter une activité
            </button>

            <h2>Découvrir UPLY</h2>
            <div className="home-links">
              {["Communauté", "Publications", "Familles", "Classement"].map(item => (
                <button key={item} onClick={() => go(item)}>
                  {item} <span>›</span>
                </button>
              ))}
            </div>

            <section className="progress-panel">
              <h3>Ta progression</h3>
              <p>Ton parcours UPLY commence aujourd'hui.</p>
              <div className="progress-bar"><div /></div>
            </section>
          </>
        )}

        {page === "Communauté" && (
          <>
            <p className="welcome">RENCONTRE LA COMMUNAUTÉ</p>
            <h1>Communauté</h1>
            <p className="page-description">
              Rejoins des groupes et échange autour de tes passions.
            </p>

            <section className="feature-panel">
              <div className="feature-icon">♧</div>
              <h2>Mes groupes</h2>
              <p>Tu n'as pas encore rejoint de groupe.</p>
              <input
                value={groupName}
                onChange={e => setGroupName(e.target.value)}
                placeholder="Nom de ton nouveau groupe"
              />
              <button className="add" onClick={createGroup}>
                + Créer un groupe
              </button>
            </section>

            <h2>Mes groupes de discussion</h2>
            {groups.length === 0 ? (
              <div className="empty-panel">
                Aucun groupe pour le moment.
              </div>
            ) : groups.map(g => (
              <button className="group-card" key={g.id}
                onClick={() => setGroup(g)}>
                <span className="group-icon">💬</span>
                <span>{g.name}</span>
                <span>›</span>
              </button>
            ))}
            {group && (
              <section className="feature-panel">
                <button className="back-button" onClick={() => setGroup(null)}>
                  ← Retour aux groupes
                </button>
                <h2>{group.name}</h2>
                <p>Discussion du groupe</p>
                <div className="chat-area">
                  {messages.map((m, i) => (
                    <div className="chat-message" key={i}>{m}</div>
                  ))}
                  {messages.length === 0 && "La discussion commence ici."}
                </div>
                <input value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Écrire un message..." />
                <button className="add" onClick={sendMessage}>Envoyer</button>
              </section>
            )}
          </>
        )}

        {page === "Publications" && (
          <>
            <p className="welcome">PARTAGE TON UNIVERS</p>
            <h1>Publications</h1>
            <section className="feature-panel">
              <h2>Créer une publication</h2>
              <textarea
                value={postText}
                onChange={e => setPostText(e.target.value)}
                placeholder="Qu'as-tu envie de partager ?"
              />
              <button className="add" onClick={createPost}>
                Publier
              </button>
            </section>
            <h2>Fil d'actualité</h2>
            {posts.length === 0 ? (
              <div className="empty-panel">
                Aucune publication pour le moment.
              </div>
            ) : posts.map(p => (
              <article className="post-card" key={p.id}>
                <strong>Mon compte</strong>
                <p>{p.text}</p>
                <small>Publication récente</small>
              </article>
            ))}
          </>
        )}

        {page === "Familles" && (
          <>
            <p className="welcome">AVANCEZ ENSEMBLE</p>
            <h1>Familles</h1>
            <section className="feature-panel">
              <div className="feature-icon">♧</div>
              <h2>Créer une famille UPLY</h2>
              <p>Rassemble jusqu'à 10 membres autour d'un objectif commun.</p>
              <button className="add" onClick={() => alert("La création de famille nécessitera un compte UPLY.")}>
                + Créer ma famille
              </button>
            </section>
            <div className="empty-panel">
              Tu ne fais partie d'aucune famille pour le moment.
            </div>
          </>
        )}

        {page === "Classement" && (
          <>
            <p className="welcome">DÉPASSE-TOI</p>
            <h1>Classement</h1>
            <section className="feature-panel">
              <div className="feature-icon">🏆</div>
              <h2>Classement mondial</h2>
              <p>Les classements apparaîtront lorsque les comptes UPLY seront connectés.</p>
            </section>
            <div className="home-links">
              {["Aujourd'hui", "Cette semaine", "Ce mois", "Cette année", "Depuis toujours"].map(x => (
                <button key={x}>{x} <span>›</span></button>
              ))}
            </div>
          </>
        )}

        {page === "Profil" && (
          <>
            <p className="welcome">TON ESPACE PERSONNEL</p>
            <h1>Mon profil</h1>
            <section className="feature-panel profile-card">
              <div className="profile-avatar">U</div>
              <h2>Mon compte UPLY</h2>
              <p>Connecte-toi pour créer ton profil personnel.</p>
              <button className="add" onClick={() => go("Connexion")}>
                Se connecter
              </button>
            </section>
            <div className="home-links">
              {["Mes amis", "Mes publications", "Mes familles", "Paramètres"].map(x => (
                <button key={x} onClick={() => go(x)}>{x} <span>›</span></button>
              ))}
            </div>
          </>
        )}

        {page === "Messages" && (
          <>
            <p className="welcome">TES CONVERSATIONS</p>
            <h1>Messages</h1>
            <div className="empty-panel">
              Tu n'as pas encore de conversation.
            </div>
            <p className="page-description">
              Tes conversations apparaîtront ici lorsque tu auras des contacts.
            </p>
          </>
        )}

        {page === "Activités" && (
          <>
            <p className="welcome">CHAQUE ACTION COMPTE</p>
            <h1>Activités</h1>
            <section className="feature-panel">
              <h2>Déclarer une activité</h2>
              <p>Cette fonctionnalité sera reliée au calcul et à la vérification des UP.</p>
              <button className="add" onClick={() => alert("Le calcul des UP sera bientôt disponible.")}>
                Déclarer mon activité
              </button>
            </section>
          </>
        )}

        {page === "Connexion" && (
          <>
            <p className="welcome">BIENVENUE DANS TON UNIVERS</p>
            <h1>Connexion</h1>
            <section className="feature-panel">
              <h2>Accéder à UPLY</h2>
              <p>La connexion par e-mail ou téléphone sera activée avec Supabase Auth.</p>
              <button className="add" onClick={() => go("Profil")}>
                Retour au profil
              </button>
            </section>
          </>
        )}

        {!["Accueil", "Communauté", "Publications", "Familles",
          "Classement", "Profil", "Messages", "Activités", "Connexion"].includes(page) && (
          <>
            <h1>{page}</h1>
            <p className="page-description">Cette page sera bientôt disponible.</p>
            <button className="add" onClick={() => go("Profil")}>Retour au profil</button>
          </>
        )}
      </main>

      <footer className="bottom-nav">
        {nav.map(([name, icon]) => (
          <button key={name}
            className={(page === name ? "nav-active " : "") +
              (name === "Ajouter" ? "nav-add" : "")}
            onClick={() => name === "Ajouter" ? go("Activités") : go(name)}>
            <span className="nav-icon">{icon}</span>
            {name !== "Ajouter" && <small>{name}</small>}
          </button>
        ))}
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
