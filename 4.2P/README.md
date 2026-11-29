Recipe project (SIT725 4.2P Database)

The Recipe project now stores its recipes in a local MongoDB database through Mongoose

## New changes
- The recipe data moved from a hard coded array to a `recipes` collection in Mongo DB
- Mongoose schema [`models/Recipe.js`]
- REST API on the server `GET /api/recipes`, `GET /api/recipes/:id`, `POST`, `PUT`, `DELETE`
- The "Add Recipe" form now saves to the database 
- seed.js loads the initial recipes

DB connection path: `mongodb://127.0.0.1:27017/recipesDB`

## Run commands
1. `npm install`
2. `npm run seed` (adds 3 starter recipes)
3. `npm start`,  (open http://localhost:3000 in browser)

## View data in compass
In Compass we can connect to `mongodb://localhost:27017` and open `recipes`
