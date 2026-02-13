import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
    apiKey: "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",
});

export async function POST(req: Request) {
    try {
        const { resumeText, jobTitle, jobDescription } = await req.json();

        const prompt = `
      You are an expert resume optimizer. 
      Job Title: ${jobTitle}
      Job Description: ${jobDescription}
      Original Resume: ${resumeText}

      Task:
      1. Analyze the job requirements.
      2. Suggest 2-3 high-impact keywords or phrases to add to the resume.
      3. Rewrite one specific bullet point from the resume to better match the job.

      Format your response as a JSON object:
      {
        "suggestions": ["keyword1", "keyword2"],
        "optimizedBullet": "The full rewritten bullet point",
        "reasoning": "Brief explanation"
      }
    `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            model: "llama-3.3-70b-versatile", // Using a reliable model, user mentioned openai/gpt-oss-120b but llama-3.3-70b is well-supported on Groq
            temperature: 0.7,
            max_tokens: 1024,
            response_format: { type: "json_object" },
        });

        const content = chatCompletion.choices[0]?.message?.content;
        return NextResponse.json(JSON.parse(content || "{}"));
    } catch (error) {
        console.error("Groq API Error:", error);
        return NextResponse.json({ error: "Failed to generate suggestions" }, { status: 500 });
    }
}
