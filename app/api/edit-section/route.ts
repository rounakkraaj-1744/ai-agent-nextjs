import Groq from 'groq-sdk';
import { getGroqChatMessageContent } from "@/lib/groq-utils";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { problem, section, currentContent, instruction } = await request.json();

    if (!problem || !section || !currentContent) {
      return Response.json(
        { 
            error: 'Missing required fields'
        },
        { 
            status: 400
        }
      );
    }

    const sectionPrompts: Record<string, string> = {
      planningAgent: 'You are an expert strategic planner. Based on the feedback and current plan, refine and improve the strategic plan.',
      insightAgent: 'You are an expert analyst. Based on the feedback, enhance the key insights and analysis with additional depth.',
      executionAgent: 'You are an expert execution strategist. Based on the feedback, enhance the execution roadmap with more detail and clarity.',
    };

    const prompt = sectionPrompts[section] || sectionPrompts.planningAgent;

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `${prompt}

                    Problem: ${problem}

                    Current Content:
                    ${currentContent}

                    ${instruction ? `User requests: ${instruction}` : ""}

                    Please enhance and refine the content above based on requests. Provide updating only text, with no JSON envelope.`,
        },
      ],
    });

    const updatedContent = getGroqChatMessageContent(response);

    return Response.json({
      title: section === 'planningAgent' ? 'Strategic Plan' : section === 'insightAgent' ? 'Key Insights & Analysis' : 'Execution Roadmap',
      content: updatedContent,
    });
  }
   catch (error) {
    console.error('[v0] Section update error:', error);
    return Response.json(
      { error: 'Failed to update section' },
      { status: 500 }
    );
  }
}