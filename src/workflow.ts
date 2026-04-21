import { WorkflowEntrypoint, WorkflowStep, WorkflowEvent } from 'cloudflare:workers';

export interface Env {
  AI: any;
  RESEARCH_AGENT: DurableObjectNamespace;
  RESEARCH_WORKFLOW: Workflow;
}

export type ResearchParams = {
  topic: string;
  agentId: string;
};

export class ResearchWorkflow extends WorkflowEntrypoint<Env, ResearchParams> {
  async run(event: WorkflowEvent<ResearchParams>, step: WorkflowStep) {
    const { topic, agentId } = event.payload;

    // Step 1: Analyze and decompose
    const decomposition = await step.do('analyze', async () => {
      const response = await this.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
        prompt: `You are a research coordinator. Break down the topic "${topic}" into 3 specific research questions. Return them as a JSON array of strings.`,
        response_format: { type: 'json_object' }
      });
      return JSON.parse(response.response).questions;
    });

    // Step 2: Research each question
    const researchFindings = [];
    for (const question of decomposition) {
      const findings = await step.do(`research-${question}`, async () => {
        const res = await this.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
          prompt: `Research Question: ${question}\nProvide 3 key facts or data points related to this question based on your training data.`
        });
        return res.response;
      });
      researchFindings.push({ question, findings });
    }

    // Step 3: Synthesize final report
    const finalReport = await step.do('synthesize', async () => {
      const prompt = `Topic: ${topic}\n\nFindings:\n${researchFindings.map(f => `Q: ${f.question}\nA: ${f.findings}`).join('\n\n')}\n\nGenerate a comprehensive research report.`;
      const res = await this.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
        prompt
      });
      return res.response;
    });

    return { finalReport };
  }
}
