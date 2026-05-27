import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { cvText } = await request.json();
    if (!cvText) {
      return NextResponse.json({ error: 'CV text is required' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are an expert CV/resume analyzer. Analyze the following CV text and return a JSON response.

CV TEXT:
${cvText}

Return ONLY valid JSON with this exact structure:
{
  "skills": ["skill1", "skill2", ...],
  "experience": "Entry Level | Mid Level | Senior Level",
  "experienceYears": 0,
  "education": "highest degree",
  "missingSkills": ["skill1", ...],
  "strengths": ["strength1", ...],
  "weaknesses": ["weakness1", ...],
  "employabilityScore": 85,
  "summary": "2-3 sentence AI summary of the candidate",
  "recommendedRoles": ["role1", "role2", ...],
  "careerLevel": "Junior | Mid | Senior | Executive"
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response format');

    const analysis = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ success: true, analysis });
  } catch (error) {
    console.error('CV Analysis Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
