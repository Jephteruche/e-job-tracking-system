import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { currentRole, skills, experience, goals } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are a career path strategist. Generate a realistic career roadmap.

CURRENT STATE:
- Role: ${currentRole}
- Skills: ${skills.join(', ')}
- Experience: ${experience}
- Career Goals: ${goals || 'Not specified'}

Return ONLY valid JSON:
{
  "currentRole": "${currentRole}",
  "milestones": [
    {
      "year": "2025",
      "role": "role title",
      "skillsNeeded": ["skill1"],
      "salaryRange": "₦XXX - ₦XXX",
      "status": "current | next | future"
    }
  ],
  "totalTimeframe": "3-5 years",
  "keyFocusAreas": ["area1", "area2"],
  "industryTrends": ["trend1", "trend2"],
  "salaryProgression": "Brief salary growth description"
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
