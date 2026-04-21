# Cloudflare AI Research Agent

This project is an AI-powered Research Agent built on Cloudflare's edge infrastructure. It leverages the latest **Agents SDK** (powered by Durable Objects) for memory and state, **Workers AI** (Llama 3.3) for reasoning, and **Workflows** for coordinating multi-step research tasks.

## Components Used

- **LLM**: `@cf/meta/llama-3.3-70b-instruct-fp8-fast` on Workers AI.
- **Workflow / Coordination**: Cloudflare Workflows are used to break down a topic into sub-questions, perform research, and synthesize a final report.
- **Memory or State**: The Cloudflare Agents SDK (Durable Objects) maintains persistent conversation history and real-time state via WebSockets.
- **User Input**: A React-based chat interface built with Vite and Tailwind CSS.

## Project Structure

- `src/index.ts`: The main entry point for the Worker. Contains the `ResearchAgent` which handles WebSocket connections and chat logic.
- `src/workflow.ts`: Defines the `ResearchWorkflow` that handles the multi-step research process.
- `frontend/`: The React application that serves as the chat interface.

## Prerequisites

- Node.js and npm installed.
- A Cloudflare account with a Paid plan (required for Workflows and Durable Objects).

## How to Run

### 1. Deploy the Backend (Worker)

You must deploy the backend to Cloudflare to use Workflows and the Agents SDK.

```bash
# Login to your Cloudflare account
npx wrangler login

# Deploy the Worker and Workflow
npx wrangler deploy
```

Once deployed, take note of your Worker's URL (e.g., `https://ai-research-agent.<your-subdomain>.workers.dev`).

### 2. Run the Frontend (UI)

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Open `frontend/src/App.tsx` and ensure the WebSocket URL points to your deployed Worker. If running locally or on the same domain, the relative paths in the code will handle it. If running the frontend locally while the backend is deployed, you may need to update the `host` variable in `App.tsx` to point to your deployed Worker URL.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to the local URL provided (usually `http://localhost:5173`).

## Usage

You can chat with the agent normally. To trigger the deep research workflow, ask it to "Research the current state of Solid-State Batteries" or include the word "research" or "report" in your prompt. The agent will then trigger the Cloudflare Workflow.
