# DevGames Frontend

Interfaccia frontend per l'applicazione DevGames sviluppata con React e Vite. Questo progetto presenta un elenco di giochi, dettagli e navigazione tramite contesto.

## 🛠️ Tecnologie utilizzate

- **React**
- **Vite**
- **CSS**
- Backend: https://github.com/matcir/DevGames-backend

## 🚀 Avvio del progetto

1. Clona il repository:
   ```bash
   git clone <url-del-repository>
   cd DevGames-frontend
   ```
2. Installa le dipendenze:
   ```bash
   npm install
   ```
3. Avvia il server di sviluppo:
   ```bash
   npm run dev
   ```
4. Apri http://localhost:5173 nel tuo browser per visualizzare l'app.

## 📁 Struttura del progetto

```
src/
├─ App.jsx
├─ index.css
├─ main.jsx
├─ assets/
├─ components/
│  ├─ GameCard.jsx
│  ├─ GamesList.jsx
│  └─ Navbar.jsx
├─ contexts/
│  └─ GamesContext.jsx
├─ layouts/
│  └─ DefaultLayout.jsx
└─ pages/
   ├─ ErrorPage.jsx
   ├─ GameDetailPage.jsx
   ├─ HomePage.jsx
   └─ WorkInProgressPage.jsx
```

## 📌 Dettagli principali

- `GamesContext` fornisce i dati dei giochi e funzioni di gestione.
- `DefaultLayout` offre la struttura comune.
- Le pagine si occupano di routing e visualizzazione dei contenuti.

## 💡 Nota

Questo progetto fa parte di un corso/sviluppo di progetto finale. Potrebbe essere incompleto o in fase di sviluppo continuo.
