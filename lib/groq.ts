import Groq from 'groq-sdk';
import { getGroqChatMessageContent, parseJSONFromModel } from "@/lib/groq-utils";
import { PlanSection, PlanReport } from "@/lib/types"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function callPlanningAgent(problem: string): Promise<PlanSection> {
  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    max_tokens: 2048,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'user',
        content: `You are an expert strategic planner. Analyze the following problem and create a detailed strategic plan with clear phases and milestones.

                    Problem: ${problem}

                    Provide your response as JSON with the following structure:
                    {
                    "title": "Strategic Plan",
                    "content": "Your detailed plan here..."
                }`,
      },
    ],
  });

  const content = getGroqChatMessageContent(response);
  return parseJSONFromModel<PlanSection>(content);
}

export async function callInsightAgent( problem: string, plan: PlanSection ): Promise<PlanSection> {
  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    max_tokens: 2048,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'user',
        content: `You are an expert analyst and strategist. Given the following problem and plan, identify key insights, potential risks, and opportunities.

                    Problem: ${problem}

                    Current Plan:
                    ${plan.content}

                    Provide your response as JSON with the following structure:
                    {
                    "title": "Key Insights & Analysis",
                    "content": "Your detailed insights here including risks and opportunities..."
                    }`,
      },
    ],
  });

  const content = getGroqChatMessageContent(response);
  return parseJSONFromModel<PlanSection>(content);
}

export async function callExecutionAgent( problem: string, plan: PlanSection, insights: PlanSection ): Promise<PlanSection> {
  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    max_tokens: 2048,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'user',
        content: `You are an expert execution strategist. Given the problem, plan, and insights, create a detailed execution roadmap with actionable steps, timelines, and success metrics.

                    Problem: ${problem}

                    Strategic Plan:
                    ${plan.content}

                    Key Insights:
                    ${insights.content}

                    Provide your response as JSON with the following structure:
                    {
                    "title": "Execution Roadmap",
                    "content": "Your detailed execution roadmap here with specific actions, timelines, and metrics..."
                    }`,
      },
    ],
  });

  const content = getGroqChatMessageContent(response);
  return parseJSONFromModel<PlanSection>(content);
}

export async function generatePlanReport(problem: string): Promise<PlanReport> {
  const planningAgent = await callPlanningAgent(problem);
  const insightAgent = await callInsightAgent(problem, planningAgent);
  const executionAgent = await callExecutionAgent(
    problem,
    planningAgent,
    insightAgent
  );

  return {
    goal: problem,
    planningAgent,
    insightAgent,
    executionAgent,
    timestamp: new Date().toISOString(),
  };
}