# NutriRecipe

[![CI](https://github.com/mrsk87/nutriRecipe/actions/workflows/ci.yml/badge.svg)](https://github.com/mrsk87/nutriRecipe/actions/workflows/ci.yml)

Chatbot that finds real recipes for the ingredients you have at home and adapts them to your quantities. The interface is in Portuguese.

![NutriRecipe interface](docs/screenshot.png)

## Features

- Recipe search by available ingredients, ranked by how many of them each recipe uses
- Recipe adapted by an LLM to the quantities you typed
- Follow-up questions about preparation, substitutions, and estimated nutrition
- Recipes saved in the browser
- Portuguese ingredients mapped to English for the recipe API
- Error messages with a retry option

## Tech stack

- **Frontend:** Vue 3, Vite, Axios, Vitest
- **Backend:** Node.js, Express, Zod
- **APIs:** [Spoonacular](https://spoonacular.com/food-api) for recipes, [OpenRouter](https://openrouter.ai/) for the LLM

## Getting started

Requirements: Node.js 20+ and API keys for Spoonacular and OpenRouter.

```bash
git clone https://github.com/mrsk87/nutriRecipe.git
cd nutriRecipe/backend
npm install
cp .env.example .env           # add your API keys
npm run dev                    # http://localhost:3000/api/health
```

In another terminal:

```bash
cd nutriRecipe/frontend
npm install
npm run dev                    # http://localhost:5173
```

Run `npm test` and `npm run lint` in either folder. The tests use fake clients, so no API keys are needed.

## How the code is organised

```
backend/src/
  routes/ -> controllers/     HTTP only
  services/                   the conversation, step by step
  domain/                     pure rules: ranking, ingredient names, question intent
  clients/                    Spoonacular and OpenRouter
  prompts/                    texts sent to the LLM
  createApp.js                connects everything
frontend/src/
  components/                 what the user sees
  composables/                state and actions (chat, ingredients, saved recipes)
  services/api.js             the only file that talks to the backend
  utils/                      pure functions
```

To add a new type of question, add its keywords in `domain/questionIntent.js` and its task in `prompts/questionPrompt.js`.

## API

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/conversations` | Adapt a recipe to a list of ingredients |
| POST | `/api/conversations/:id/questions` | Ask about the recipe |
| DELETE | `/api/conversations/:id` | End the conversation |
| GET | `/api/health` | Health check |

Conversations are kept in memory for 24 hours and are lost when the server restarts.

## Environment variables

| Variable | Where | Description |
| --- | --- | --- |
| `SPOONACULAR_API_KEY`, `OPENROUTER_API_KEY` | backend | Required |
| `OPENROUTER_MODEL` | backend | Optional LLM model |
| `ALLOWED_ORIGINS` | backend | Frontend addresses allowed by CORS |
| `VITE_API_URL` | frontend | Backend address, set in `.env.development` and `.env.production` |

## License

[MIT](LICENSE)
