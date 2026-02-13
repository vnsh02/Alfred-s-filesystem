import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
    apiKey: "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",
});

export async function POST(req: Request) {
    try {
        const { resumeText, jobTitle, jobDescription, mode } = await req.json();

        if (mode === "latex") {
            const prompt = `
          You are a professional resume writer and LaTeX expert.
          Convert the following resume into a professional, ATS-optimized LaTeX document, TAILORED for the job below.
          
          Job Title: ${jobTitle}
          Job Description: ${jobDescription}
          Original Resume: ${resumeText}

          Requirements:
          1. Use standard LaTeX packages (article, geometry, enumitem).
          2. Explicitly highlight skills and experience relevant to the job.
          3. Ensure it looks modern and professional.
          4. Return ONLY the LaTeX code, starting with \\documentclass and ending with \\end{document}.
          5. Do not include any explanations or markdown formatting outside the code.
        `;

            const chatCompletion = await groq.chat.completions.create({
                messages: [{ role: "user", content: prompt }],
                model: "llama-3.3-70b-versatile",
                temperature: 0.1,
                max_tokens: 4096,
            });

            return NextResponse.json({ latex: chatCompletion.choices[0]?.message?.content });
        }

        // Default: Suggestions and optimized bullet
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
            messages: [{ role: "user", content: prompt }],
            model: "llama-3.3-70b-versatile",
            temperature: 0.7,
            max_tokens: 1024,
            response_format: { type: "json_object" },
        });

        const content = chatCompletion.choices[0]?.message?.content;
        return NextResponse.json(JSON.parse(content || "{}"));
    } catch (error: any) {
        console.error("Groq API Error:", error);
        return NextResponse.json({ error: "Failed to generate suggestions" }, { status: 500 });
    }
}
