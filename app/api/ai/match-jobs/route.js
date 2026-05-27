import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { userSkills, userExperience, jobs } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are an AI job matching engine. Match the user to the provided jobs and return ranked results.

USER PROFILE:
- Skills: ${userSkills.join(', ')}
- Experience Level: ${userExperience}

JOBS TO MATCH:
${JSON.stringify(jobs, null, 2)}

For each job, return a match score (0-100) and a brief reason. Return ONLY valid JSON:
{
  "matches": [
    {
      "jobId": "id from jobs array",
      "matchScore": 85,
      "reason": "brief explanation why",
      "missingSkills": ["skill1"],
      "category": "Best Fit | Reach | Safe"
    }
  ]
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response');

    const data = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ success: true, ...data });
  } catch (error) {
    console.error('Job Match Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
