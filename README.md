# NutriRecipe

Chatbot that suggests recipes from the ingredients you have at home, with nutritional information and step-by-step instructions. The interface is in Portuguese.

![NutriRecipe interface](docs/screenshot.png)

## Features

- Recipe search by available ingredients, ranked by how many of them each recipe uses
- Nutritional values per serving: calories, protein, carbohydrates, fat, and fiber
- Conversational answers and instructions written by an LLM
- Portuguese ingredients mapped to English for the recipe API
- Error messages with a retry option

## Tech stack

- **Frontend:** Vue 3, Vite, Axios
- **Backend:** Node.js, Express, express-session
- **APIs:** [Spoonacular](https://spoonacular.com/food-api) for recipes, [OpenRouter](https://openrouter.ai/) for the LLM (Google Gemma)

## Getting started

Requirements: Node.js 18+ and API keys for Spoonacular and OpenRouter.

**Backend**

```bash
git clone https://github.com/mrsk87/nutriRecipe.git
cd nutriRecipe/backend
npm install
cp .env.example .env           # add your API keys
npm run dev
```

**Frontend**, in another terminal:

```bash
cd nutriRecipe/frontend
npm install
npm run dev
```

- App: http://localhost:5173
- API: http://localhost:3000/api/health

## API

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/chat/ingredients` | Suggest recipes from a list of ingredients |
| POST | `/api/chat/choose-recipe` | Select one of the suggested recipes |
| GET | `/api/chat/instructions` | Get the instructions for the selected recipe |
| POST | `/api/chat/reset` | Restart the conversation |
| GET | `/api/chat/session-state` | Get the current session state |

## Project structure

```
backend/src/controllers/   chat flow
backend/src/services/      Spoonacular and OpenRouter clients
backend/src/routes/        API routes
frontend/src/              Vue application
```

## License

[MIT](LICENSE)
