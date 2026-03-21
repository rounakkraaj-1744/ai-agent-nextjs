import { generatePlanReport } from '@/lib/groq';

export async function POST(request: Request) {
  try {
    const { problem } = await request.json();

    if (!problem || typeof problem !== 'string' || problem.trim().length === 0) {
      return Response.json(
        { error: 'Problem statement is required' },
        { status: 400 }
      );
    }

    const report = await generatePlanReport(problem);
    return Response.json(report);
  } 
  catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('[API] Plan generation error:', errorMessage, error);
    return Response.json(
      { error: `Failed to generate plan: ${errorMessage}` },
      { status: 500 }
    );
  }
}