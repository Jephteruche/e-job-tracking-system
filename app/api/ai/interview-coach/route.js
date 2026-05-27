import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { question, answer, role, context } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are an expert interview coach. Evaluate this interview response.

ROLE BEING INTERVIEWED FOR: ${role}
INTERVIEW QUESTION: ${question}
CANDIDATE'S ANSWER: ${answer}

Return ONLY valid JSON:
{
  "score": 78,
  "grade": "B+",
  "feedback": "Detailed paragraph feedback",
  "strengths": ["strength1", "strength2"],
  "improvements": ["improvement1", "improvement2"],
  "idealAnswer": "A brief ideal answer outline",
  "keywords": ["keyword that should have been used"],
  "nextQuestion": "A follow-up question based on their answer"
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response');

    return NextResponse.json({ success: true, evaluation: JSON.parse(jsonMatch[0]) });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
