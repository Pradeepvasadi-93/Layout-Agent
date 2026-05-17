# Layout Agent

A proof-of-concept app that uses a React client and an Express server to update JSON layouts from natural language prompts. The frontend sends user requests to the backend, which forwards them to OpenAI and returns layout changes with a short explanation.

## Client

### Project description

The client is a Vite + React app that displays the current layout and a chat interface. It sends user instructions to the server and applies the returned layout update.

### Prerequisites

- Node.js 18+ recommended
- No additional API key needed in the client

### Setup

1. From the repository root:
   ```bash
   cd client
   npm install
   ```
2. Start the client:
   ```bash
   npm run dev
   ```
3. Ensure the server is running on `http://localhost:3000` so the frontend can reach `/api/chat`.

### How to use

Type layout instructions into the chat input. Example prompts:

- `Move the heading to the top`
- `Make the product image larger and center it`
- `Add a discount badge in the upper right`
- `Resize the canvas for mobile proportions`

### Tech stack

- React
- Vite
- Axios
- CSS for UI styling

## Server

### Project description

The server is an Express app that receives prompt requests, builds a system prompt for the LLM, and validates the returned JSON layout. It then responds with the updated layout and explanation.

### Prerequisites

- Node.js 18+ recommended
- OpenAI API key stored in `server/.env`

### Setup

1. From the repository root:
   ```bash
   cd server
   npm install
   ```
2. Create `server/.env` with:
   ```env
   OPENAI_API_KEY=your_api_key_here
   PORT=3000
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

### How to use

The server automatically handles requests from the client at `/api/chat`. It expects a JSON body with `message`, `layout`, and `history`, and returns:

- `explanation`
- `updatedLayout`

### Tech stack

- Express.js
- cors
- dotenv
- OpenAI Node SDK
- Custom JSON validation in `server/src/utils/jsonValidator.js`

## Full setup

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd layout-agent
   ```
2. Install dependencies for both server and client:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
3. Configure `server/.env`:
   ```env
   OPENAI_API_KEY=your_api_key_here
   PORT=3000
   ```
4. Run the server and client in separate terminals:
   ```bash
   cd server
   npm run dev
   ```
   ```bash
   cd client
   npm run dev
   ```

Open the client URL shown by Vite in the browser.
