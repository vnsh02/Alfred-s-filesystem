import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
    apiKey: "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",
});

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: "No text provided" }, { status: 400 });
        }

        const prompt = `
      Extract the following information from the resume text below:
      - Name
      - Email
      - Education (highest degree, institution, year)
      - Experience (last 2 roles: title, company, duration, 1 key achievement each)
      - Top 5 Skills
      - Professional Summary (1 sentence)

      Text:
      ${text}

      Format the response as a valid JSON object:
      {
        "name": "...",
        "email": "...",
        "education": {
          "degree": "...",
          "institution": "...",
          "year": "..."
        },
        "experience": [
          { "title": "...", "company": "...", "duration": "...", "achievement": "..." },
          ...
        ],
        "skills": ["...", "...", "...", "...", "..."],
        "summary": "..."
      }
    `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "llama-3.3-70b-versatile",
            temperature: 0.1,
            max_tokens: 1024,
            response_format: { type: "json_object" },
        });

        const content = chatCompletion.choices[0]?.message?.content;
        return NextResponse.json(JSON.parse(content || "{}"));
    } catch (error: any) {
        console.error("Extraction Error:", error);
        return NextResponse.json({ error: "Failed to extract info: " + error.message }, { status: 500 });
    }
}
