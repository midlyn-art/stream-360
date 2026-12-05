// ===================================
// STREAM 360 - CONFIGURATION SUPABASE
// ===================================

const SUPABASE_URL = "https://yjakcarfhlmaluyvqcvj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_2buSkVZsnbZPbC351DWs8w_BkXXfA6_";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// ===================================
// CATALOGUE STREAM 360
// ===================================

const items = [
 {id:1,title:"L'horizon rouge",category:"Films",year:"2026",kind:"Film • Démo",desc:"Un récit original de démonstration.",c1:"#7d1d34",c2:"#17101e"},
 {id:2,title:"Code silencieux",category:"Séries",year:"2026",kind:"Série • Démo",desc:"Une série fictive autour du mystère et de la technologie.",c1:"#174052",c2:"#10121d"},
 {id:3,title:"Les étoiles d'Okap",category:"Animés",year:"2026",kind:"Animé • Démo",desc:"Une aventure animée fictive.",c1:"#4b286f",c2:"#171126"},
 {id:4,title:"Planète vivante",category:"Documentaires",year:"2026",kind:"Documentaire • Démo",desc:"Un aperçu de la nature et des écosystèmes.",c1:"#285b48",c2:"#101e1a"},
 {id:5,title:"Au rythme du jeu",category:"Gaming",year:"2026",kind:"Gaming • Démo",desc:"Un espace consacré aux jeux vidéo.",c1:"#74421c",c2:"#1d1511"},
 {id:6,title:"Scène ouverte",category:"Musique",year:"2026",kind:"Musique • Démo",desc:"Une vitrine musicale fictive.",c1:"#71334e",c2:"#1b111a"}
];

let activeCategory = "Tous";
let query = "";

const grid = document.getElementById("contentGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("resultCount");
const loginDialog = document.getElementById("loginDialog");
const loginButton = document.getElementById("loginOpen");

// ===================================
// FAVORIS
// ===================================

function isSaved(id) {
  try {
    return JSON.parse(localStorage.getItem("stream360-favs") || "[]").includes(id);
  } catch (e) {
    return false;
  }
}

// ===================================
// AFFICHAGE DU CATALOGUE
// ===================================

function render() {
  const filtered = items.filter(x =>
    (activeCategory === "Tous" || x.category === activeCategory) &&
    (x.title + " " + x.category + " " + x.desc)
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  grid.innerHTML = filtered.map(x => `
    <article class="content-card">
      <div class="card-art" style="--c1:${x.c1};--c2:${x.c2}">
        <span class="card-tag">${x.category.toUpperCase()}</span>
        <strong>${x.title}</strong>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>${x.kind}</span><span>${x.year}</span>
        </div>
        <h3>${x.title}</h3>
        <p>${x.desc}</p>
        <div class="card-actions">
          <button class="details-btn" data-details="${x.id}">
            En savoir plus →
          </button>
          <button class="favorite-btn ${isSaved(x.id) ? "saved" : ""}"
            data-fav="${x.id}">
            ${isSaved(x.id) ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  `).join("");

  empty.hidden = filtered.length > 0;
  count.textContent = `${filtered.length} contenu(s) de démonstration`;

  document.querySelectorAll("[data-category]").forEach(b => {
    b.classList.toggle("active", b.dataset.category === activeCategory);
  });

  document.querySelectorAll(".cat-chip").forEach(b => {
    b.classList.toggle("selected", b.dataset.category === activeCategory);
  });
}

function setCategory(category) {
  activeCategory = category;
  render();
  document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});
}

// ===================================
// FENÊTRE DE CONNEXION
// ===================================

loginDialog.innerHTML = `
  <form class="dialog-card" id="authForm">
    <button type="button" class="dialog-close" id="closeAuth">×</button>

    <p class="eyebrow">BIENVENUE SUR STREAM 360</p>
    <h2 id="authTitle">Connexion</h2>

    <p class="muted" id="authMessage">
      Connecte-toi à ton compte STREAM 360.
    </p>

    <label>Adresse e-mail
      <input id="authEmail" type="email"
        placeholder="vous@exemple.com" required>
    </label>

    <label>Mot de passe
      <input id="authPassword" type="password"
        placeholder="Au moins 8 caractères" minlength="8" required>
    </label>

    <button type="submit" class="primary-btn full" id="authSubmit">
      Se connecter
    </button>

    <button type="button" class="outline-btn full" id="authSwitch">
      Créer un compte
    </button>
  </form>
`;

let isSignup = false;

document.getElementById("closeAuth").onclick = () => {
  loginDialog.close();
};

document.getElementById("authSwitch").onclick = () => {
  isSignup = !isSignup;

  document.getElementById("authTitle").textContent =
    isSignup ? "Créer un compte" : "Connexion";

  document.getElementById("authSubmit").textContent =
    isSignup ? "Créer mon compte" : "Se connecter";

  document.getElementById("authSwitch").textContent =
    isSignup ? "J'ai déjà un compte" : "Créer un compte";

  document.getElementById("authMessage").textContent =
    isSignup ? "Inscris-toi pour rejoindre STREAM 360." :
    "Connecte-toi à ton compte STREAM 360.";
};

// ===================================
// INSCRIPTION ET CONNEXION
// ===================================

document.getElementById("authForm").addEventListener("submit", async e => {
  e.preventDefault();

  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const message = document.getElementById("authMessage");
  const submit = document.getElementById("authSubmit");

  submit.disabled = true;
  message.textContent = "Patiente un instant...";

  try {
    let result;

    if (isSignup) {
      result = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin + window.location.pathname
        }
      });
    } else {
      result = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });
    }

    if (result.error) throw result.error;

    if (isSignup && !result.data.session) {
      message.textContent =
        "Compte créé ! Vérifie ta boîte e-mail pour confirmer ton adresse.";
    } else {
      message.textContent = "Connexion réussie !";
      setTimeout(() => loginDialog.close(), 1200);
    }

  } catch (error) {
    message.textContent = "Erreur : " + error.message;
  } finally {
    submit.disabled = false;
  }
});

// ===================================
// ÉTAT DU COMPTE
// ===================================

supabaseClient.auth.onAuthStateChange((event, session) => {
  loginButton.textContent = session ? "Déconnexion" : "Connexion";
});

loginButton.onclick = async () => {
  const { data } = await supabaseClient.auth.getSession();

  if (data.session) {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      alert("Erreur de déconnexion : " + error.message);
    }
  } else {
    loginDialog.showModal();
  }
};

// ===================================
// BOUTONS ET RECHERCHE
// ===================================

document.addEventListener("click", e => {
  const cat = e.target.closest("[data-category]");

  if (cat) {
    setCategory(cat.dataset.category);
    return;
  }

  const fav = e.target.closest("[data-fav]");

  if (fav) {
    let saved = [];

    try {
      saved = JSON.parse(localStorage.getItem("stream360-favs") || "[]");
    } catch (e) {}

    const id = Number(fav.dataset.fav);

    saved = saved.includes(id)
      ? saved.filter(v => v !== id)
      : [...saved, id];

    localStorage.setItem("stream360-favs", JSON.stringify(saved));
    render();
    return;
  }

  const detail = e.target.closest("[data-details]");

  if (detail) {
    const item = items.find(v => v.id === Number(detail.dataset.details));

    showInfo(
      item.title,
      item.desc + " Cette fiche est une démonstration."
    );
  }
});

document.getElementById("searchToggle").onclick = () => {
  document.getElementById("searchPanel").classList.toggle("open");
  document.getElementById("searchInput").focus();
};

document.getElementById("searchInput").addEventListener("input", e => {
  query = e.target.value;
  render();
});

document.getElementById("menuToggle").onclick = () => {
  document.querySelector(".desktop-nav").classList.toggle("open");
};

document.getElementById("exploreBtn").onclick = () => {
  document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});
};

document.getElementById("plansBtn").onclick = () => {
  document.getElementById("abonnements").scrollIntoView({behavior:"smooth"});
};

document.getElementById("notifyBtn").onclick = () => {
  showInfo(
    "Abonnements",
    "Les formules et les paiements seront configurés après validation."
  );
};

// ===================================
// INFORMATIONS
// ===================================

function showInfo(title, text) {
  document.getElementById("infoTitle").textContent = title;
  document.getElementById("infoText").textContent = text;
  document.getElementById("infoDialog").showModal();
}

// ===================================
// DÉMARRAGE
// ===================================

render();
