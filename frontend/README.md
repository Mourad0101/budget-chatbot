# 💰 Budget Advisor AI — Frontend

Interface utilisateur React pour le chatbot de gestion de budget personnel.

## Démarrage

```bash
npm install
npm run dev        # http://localhost:5173
```

## Structure

```
src/
├── App.jsx              ← Racine : état global, modal, navigation
├── api.js               ← Appels HTTP vers le backend FastAPI
├── index.css            ← Système de design (variables CSS)
└── components/
    ├── Sidebar.jsx      ← Barre latérale : nav, dépenses, aperçu
    ├── Chatbot.jsx      ← Interface de chat
    ├── ExpenseForm.jsx  ← Modal d'ajout de dépense
    └── ExpenseList.jsx  ← Liste compacte de dépenses
```

## Stack

- **React 18** + **Vite**
- **CSS Vanilla** (variables CSS, pas de Tailwind)
- **Google Fonts** — Inter

## Linting

```bash
npx eslint src/
```

---

> Backend API : voir `../backend/README.md`
> README complet : voir `../README.md`
