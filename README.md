# CS-554 Lab 6: Pokémon Trainer Application

A full-stack Pokémon catching application built with React, Redux, GraphQL, Express, and Redis.

## Installing client and server dependencies

```bash
npm run install-all
```


## Running the Application

### Option 1: Run Both Server and Client Together (Recommended)
```bash
npm start
```
or
```bash
npm run dev
```

This will start:
- **GraphQL Server** on `http://localhost:4000`
- **React Client** on `http://localhost:5173` (or another port if 5173 is taken)

### Option 2: Run Separately

**Terminal 1 - Start the GraphQL Server:**
```bash
npm run server
```

**Terminal 2 - Start the React Client:**
```bash
npm run client
```

## Important Notes

1. **Redis Connection:** 
   - The server will automatically connect to Redis on the default port (6379)
   - If Redis is not running, the server will fail to start
   - Check Redis status: `redis-cli ping` (should return `PONG`)

2. **GraphQL Server:**
   - Runs on port 4000
   - Uses Apollo Server with custom GraphQL schema
   - Caches Pokémon data in Redis (1 hour TTL)

3. **React Client:**
   - Uses Vite as the build tool
   - Connects to GraphQL server at `http://localhost:4000`
   - Redux store manages trainer and Pokémon team state

4. **Data Source:**
   - Fetches Pokémon data from PokeAPI GraphQL endpoint
   - Data is cached in Redis to reduce API calls

## Project Structure

```
Lab6/
├── server/              # GraphQL backend
│   ├── app.js          # Apollo Server setup
│   ├── redis.js        # Redis client configuration
│   ├── pokemonService.js # PokeAPI integration
│   └── schema/         # GraphQL schema
│       ├── typeDefs.js # Type definitions
│       └── resolvers.js # Query resolvers
│
├── client/             # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── redux/      # Redux store and slices
│   │   ├── graphql/    # Apollo Client setup
│   │   └── css/        # Stylesheets
│   └── public/         # Static assets
│
└── package.json        # Root package.json with scripts
```

## Author

Sairithik Komuravelly (20029694)

