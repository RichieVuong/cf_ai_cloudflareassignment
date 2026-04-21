# AI Prompts Used

This project was built with the assistance of an AI coding assistant (Antigravity/Gemini). Below are the main prompts and intents used to generate the code and architecture.

## Prompts and Intents

1. **Project Setup & Discovery**
   - *Prompt intent*: "Research Cloudflare Agents and the provided links (`https://agents.cloudflare.com/`, `https://developers.cloudflare.com/agents/`) to understand how to use Workers AI with Llama 3.3, Workflows for coordination, and Durable Objects for memory."

2. **Backend Architecture**
   - *Prompt intent*: "Build a Cloudflare Worker using the new `@cloudflare/agents` SDK. Create a `ResearchAgent` class that extends `Agent` to handle WebSockets and state. Use Llama 3.3 (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`) for chat responses."

3. **Workflow Implementation**
   - *Prompt intent*: "Implement a `ResearchWorkflow` extending `WorkflowEntrypoint` that takes a topic, uses Llama 3.3 to break it down into 3 sub-questions, 'researches' those questions using the LLM, and finally synthesizes a comprehensive report. Configure `wrangler.toml` with the necessary `[ai]`, `durable_objects`, and `workflows` bindings."

4. **Frontend UI**
   - *Prompt intent*: "Create a premium React chat interface using Vite and Tailwind CSS. Connect it to the Agent using WebSockets. Implement a sleek dark mode design with glassmorphism and real-time status indicators (e.g., 'Connecting...', 'Connected to Edge'). Add buttons to easily trigger the 'Deep Research' workflow."

5. **Internship Application Question Formulation**
   - *Prompt intent*: "Draft a response to 'Why are you interested in Cloudflare's Software Engineering Internship? What products or features are you interested in building?' that sounds natural, passionate, and specifically highlights an interest in the infrastructure layer of AI (Durable Objects, Workflows) rather than just building chatbots."

6. **Git Operations & Final Polish**
   - *Prompt intent*: "Initialize a git repository, add a `.gitignore` to exclude `node_modules`, commit the code, and force push it to a clean remote repository."
