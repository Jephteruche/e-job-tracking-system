import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { jobTitle, company, department } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are an expert HR professional. Generate a complete job description for:
- Job Title: ${jobTitle}
- Company: ${company || 'Our Company'}
- Department: ${department || 'Technology'}

Return ONLY valid JSON:
{
  "title": "${jobTitle}",
  "summary": "2-3 sentence role overview",
  "responsibilities": ["resp1", "resp2", "resp3", "resp4", "resp5"],
  "requirements": ["req1", "req2", "req3", "req4"],
  "niceToHave": ["skill1", "skill2"],
  "skills": ["skill1", "skill2", "skill3"],
  "salaryRange": "₦XXX,000 - ₦XXX,000",
  "benefits": ["benefit1", "benefit2", "benefit3"],
  "workType": "Full-time | Contract | Remote",
  "experienceLevel": "Entry | Mid | Senior"
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response');

    return NextResponse.json({ success: true, jobDescription: JSON.parse(jsonMatch[0]) });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
