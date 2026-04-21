import { Agent } from 'agents';
import { ResearchWorkflow } from './workflow';

export interface Env {
  AI: any;
  RESEARCH_AGENT: DurableObjectNamespace;
  RESEARCH_WORKFLOW: Workflow;
}

export class ResearchAgent extends Agent<Env> {
  async onMessage(message: string) {
    // Basic chat response using LLM
    const response = await this.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
      messages: [
        { role: 'system', content: 'You are a Research Assistant. You can trigger a deep research workflow if the user asks for a report or deep research on a topic.' },
        ...this.state.messages,
        { role: 'user', content: message }
      ]
    });

    // Save to state (Agents SDK handles this)
    this.state.messages.push({ role: 'user', content: message });
    this.state.messages.push({ role: 'assistant', content: response.response });

    // Send back to client
    this.broadcast(response.response);

    // Check if we should trigger research
    if (message.toLowerCase().includes('research') || message.toLowerCase().includes('report')) {
      await this.triggerResearch(message);
    }
  }

  async triggerResearch(topic: string) {
    this.broadcast("🚀 Starting a deep research workflow for you...");
    
    const instance = await this.env.RESEARCH_WORKFLOW.create({
      params: {
        topic,
        agentId: this.id.toString()
      }
    });

    this.broadcast(`Workflow started: ${instance.id}`);
    
    // In a real app, we might poll or have the workflow call back.
    // For this demo, we'll just inform the user.
  }
}

export default {
  async fetch(request: Request, env: Env) {
    return await Agent.fetch(request, env);
  }
};

export { ResearchWorkflow };
