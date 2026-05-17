# 💰 Budget Advisor AI

> **Application de gestion de budget personnelle avec conseiller IA intégré**

Un chatbot full-stack intelligent qui aide les utilisateurs à suivre leurs dépenses et à recevoir des conseils financiers personnalisés en temps réel, propulsé par le modèle **LLaMA 3.1** via l'API Groq.

![Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Stack](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)
![Stack](https://img.shields.io/badge/LLaMA_3.1-Groq-F55036?logo=meta&logoColor=white)
![Stack](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)

---

## 📸 Aperçu

| Barre latérale + État vide | Conversation active |
|:---:|:---:|
| Barre de navigation sombre, aperçu des dépenses par catégorie, suggestions cliquables | Bulles de messages, animation de frappe, conseils IA personnalisés |

---

## 🏗️ Architecture

```
budget-chatbot/
├── frontend/          ← Application React (Vite)
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── index.css
│       └── components/
│           ├── Sidebar.jsx
│           ├── Chatbot.jsx
│           ├── ExpenseForm.jsx
│           └── ExpenseList.jsx
│
└── backend/           ← API REST FastAPI
    ├── main.py
    ├── database.py
    ├── models.py
    ├── .env            ← GROQ_API_KEY (non versionné)
    ├── routes/
    │   ├── expenses.py
    │   └── chat.py
    └── services/
        ├── expense_service.py
        └── chat_service.py
```

---

## ✨ Fonctionnalités

- 💬 **Chat IA** — Posez n'importe quelle question financière et recevez des conseils personnalisés
- 📊 **Aperçu des dépenses** — Barres de progression par catégorie en temps réel dans la barre latérale
- ➕ **Ajout de dépenses** — Modal élégant avec liste déroulante de catégories
- 🗑️ **Suppression** — Supprimez une dépense depuis la barre latérale (hover → ✕)
- 📋 **Historique** — Les conversations sont sauvegardées dans le `localStorage`
- 💡 **Suggestions** — 4 chips de démarrage rapide pour guider l'utilisateur
- ⚡ **Temps réel** — Interface réactive avec animation de frappe et défilement automatique

---

## 🚀 Démarrage Rapide

### Prérequis

| Outil | Version minimale |
|---|---|
| Node.js | 18+ |
| Python | 3.10+ |
| Clé API Groq | Gratuite sur [console.groq.com](https://console.groq.com) |

### 1. Backend (FastAPI)

```bash
cd backend

# Créer et activer l'environnement virtuel
python -m venv venv
source venv/bin/activate        # Windows : venv\Scripts\activate

# Installer les dépendances
pip install -r requirements.txt

# Configurer la clé API
echo "GROQ_API_KEY=votre_clé_groq_ici" > .env

# Lancer le serveur
uvicorn main:app --reload
```

Le serveur démarre sur **http://localhost:8000**
Documentation Swagger interactive : **http://localhost:8000/docs**

### 2. Frontend (React)

```bash
cd frontend

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application est accessible sur **http://localhost:5173**

---

## 🔌 API REST

| Méthode | Endpoint | Description |
|---|---|---|
| `GET` | `/expenses` | Lister toutes les dépenses |
| `POST` | `/expenses` | Créer une dépense |
| `DELETE` | `/expenses/{id}` | Supprimer une dépense |
| `POST` | `/chat` | Envoyer un message, recevoir un conseil IA |

### Exemple — Ajouter une dépense

```bash
curl -X POST http://localhost:8000/expenses \
  -H "Content-Type: application/json" \
  -d '{"amount": 45.50, "category": "Food & Dining", "date": "2026-05-17", "description": "Déjeuner"}'
```

### Exemple — Demander un conseil

```bash
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Comment réduire mes dépenses ?"}'
```

---

## 🤖 Comment l'IA Fonctionne

L'IA ne répond pas à des questions financières génériques — elle répond en se basant sur **vos vraies données de dépenses** :

```
Résumé de vos dépenses → Injection dans le prompt → LLaMA 3.1 → Conseil personnalisé
```

Ce pattern est appelé **RAG simplifié** (Retrieval-Augmented Generation) :
au lieu d'une base vectorielle complexe, le service construit un résumé textuel des dépenses et l'injecte directement dans le prompt envoyé au LLM.

---

## 🛠️ Stack Technique

### Frontend
| Technologie | Rôle |
|---|---|
| React 18 | Framework UI composants |
| Vite | Build tool & serveur de développement |
| CSS Variables | Système de design sans framework |
| Google Fonts (Inter) | Typographie professionnelle |

### Backend
| Technologie | Rôle |
|---|---|
| FastAPI | Framework API REST (Python) |
| Pydantic v2 | Validation des données |
| SQLite | Base de données relationnelle |
| Groq SDK | Client pour l'API LLM |
| python-dotenv | Gestion des variables d'environnement |
| Uvicorn | Serveur ASGI |

### IA
| Technologie | Rôle |
|---|---|
| Groq Cloud | Plateforme d'inférence ultra-rapide |
| LLaMA 3.1 (8B) | Modèle de langage (Meta, open-source) |

---

## 📁 Variables d'Environnement

Créer un fichier `backend/.env` :

```env
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxx
```

> ⚠️ Ne jamais committer ce fichier dans Git. Il est déjà dans `.gitignore`.

---

## 🔮 Extensions Futures

- [ ] Graphiques interactifs avec Chart.js
- [ ] Authentification utilisateur (JWT)
- [ ] Déploiement cloud (Railway / Render / Vercel)
- [ ] Export CSV/PDF des dépenses
- [ ] Progressive Web App (PWA)
- [ ] Migration SQLite → PostgreSQL (multi-utilisateurs)

---

## 👨‍💻 Développé dans le cadre de

**Spécialisation en Développement de Chatbots**
Modules : React · FastAPI · Intégration LLM

---

*React 18 · FastAPI · LLaMA 3.1 · SQLite · Python 3.13 · Vite 8*
