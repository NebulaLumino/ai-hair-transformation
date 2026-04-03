import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || "",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { formData } = await req.json();
    const prompt = buildPrompt(formData);
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

function buildPrompt(formData: any): string {
  const fields = `- Currenthair: ${formData['currentHair'] || 'Not specified'}
- Desiredlook: ${formData['desiredLook'] || 'Not specified'}
- Skintone: ${formData['skinTone'] || 'Not specified'}
- Maintenancetolerance: ${formData['maintenanceTolerance'] || 'Not specified'}
- Budget: ${formData['budget'] || 'Not specified'}
- Lifestyle: ${formData['lifestyle'] || 'Not specified'}
- Upcomingevents: ${formData['upcomingEvents'] || 'Not specified'}
- Colorhistory: ${formData['colorHistory'] || 'Not specified'}`;
  const template = `You are an expert colorist and hair stylist. Based on the following transformation details, create a comprehensive hair transformation roadmap.

{fields}

Please provide:
1. Color Transformation Roadmap (step-by-step process over months)
2. Technique Recommendations (balayage, foil highlights, semi-permanent, etc.)
3. Style Options that Complement Face Shape (with specific cut/style suggestions)
4. Maintenance Schedule (at-home and salon appointments)
5. Product Recommendations (sulfate-free shampoo, purple shampoo, etc.)
6. Stylist Consultation Questions (exactly what to ask at the salon)
7. Realistic Timeline (how long each stage takes)

Format in clean markdown with a timeline table, product recommendations, and specific advice.`;
  return template.replace("{fields}", fields);
}
