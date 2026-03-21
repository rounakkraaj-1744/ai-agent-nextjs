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
    console.error('[v0] Plan generation error:', error);
    return Response.json(
      { error: 'Failed to generate plan' },
      { status: 500 }
    );
  }
}