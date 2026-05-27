import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { userSkills, targetRole } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are a career skills advisor. Identify skill gaps for the target role.

USER'S CURRENT SKILLS: ${userSkills.join(', ')}
TARGET ROLE: ${targetRole}

Return ONLY valid JSON:
{
  "missingSkills": ["skill1", "skill2"],
  "strongSkills": ["skill1"],
  "partialSkills": ["skill1"],
  "overallReadiness": 72,
  "prioritySkills": ["most important missing skill 1", "most important missing skill 2"],
  "estimatedTimeToReady": "3-6 months",
  "learningPlan": [
    { "skill": "skill1", "resources": ["YouTube", "Udemy"], "priority": "High" }
  ]
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response');

    return NextResponse.json({ success: true, ...JSON.parse(jsonMatch[0]) });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
