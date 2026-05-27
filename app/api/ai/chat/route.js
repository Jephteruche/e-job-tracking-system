import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { message, userProfile, history } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemContext = `
You are CareerAI, an intelligent career assistant for the E-Job Tracker platform.
You help Nigerian students and professionals with job searching, career advice, CV tips, skill development, and interview preparation.
Keep responses concise, practical, and encouraging. Use Nigerian context when relevant.

USER PROFILE: ${userProfile ? JSON.stringify(userProfile) : 'Not provided'}
`;

    // Build conversation history for context
    const conversationHistory = history?.map(h => `${h.role === 'user' ? 'User' : 'AI'}: ${h.content}`).join('\n') || '';

    const fullPrompt = `${systemContext}\n\nCONVERSATION HISTORY:\n${conversationHistory}\n\nUser: ${message}\n\nAI:`;

    const result = await model.generateContent(fullPrompt);
    const response = result.response.text();

    return NextResponse.json({ success: true, response });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
