# 💰 Budget Advisor AI — Backend

API REST FastAPI qui alimente le chatbot de gestion de budget.

## Démarrage

```bash
# 1. Environnement virtuel
python -m venv venv
source venv/bin/activate       # Windows : venv\Scripts\activate

# 2. Dépendances
pip install -r requirements.txt

# 3. Clé API Groq (obligatoire)
echo "GROQ_API_KEY=gsk_xxxxxxxxxxxx" > .env

# 4. Lancer le serveur
uvicorn main:app --reload
```

Serveur actif sur **http://localhost:8000**
Documentation Swagger : **http://localhost:8000/docs**

## Structure

```
backend/
├── main.py                  ← App FastAPI, CORS, routes
├── database.py              ← Connexion SQLite + init schéma
├── models.py                ← Modèles Pydantic (validation)
├── .env                     ← GROQ_API_KEY (jamais dans git)
├── requirements.txt
├── routes/
│   ├── expenses.py          ← GET / POST / DELETE /expenses
│   └── chat.py              ← POST /chat
└── services/
    ├── expense_service.py   ← Logique base de données
    └── chat_service.py      ← Construction prompt + appel Groq
```

## Endpoints

| Méthode | Route | Corps (JSON) | Description |
|---|---|---|---|
| `GET` | `/expenses` | — | Lister toutes les dépenses |
| `POST` | `/expenses` | `{amount, category, date, description}` | Créer une dépense |
| `DELETE` | `/expenses/{id}` | — | Supprimer une dépense |
| `POST` | `/chat` | `{message}` | Conseil IA personnalisé |

## Variables d'Environnement

| Variable | Obligatoire | Description |
|---|---|---|
| `GROQ_API_KEY` | ✅ Oui | Clé API Groq (console.groq.com) |

## Dépendances Principales

| Package | Version | Rôle |
|---|---|---|
| fastapi | 0.136 | Framework API REST |
| uvicorn | 0.47 | Serveur ASGI |
| pydantic | 2.13 | Validation des données |
| groq | 1.2 | Client LLM Groq/LLaMA |
| python-dotenv | 1.2 | Variables d'environnement |

---

> README complet du projet : voir `../README.md`
