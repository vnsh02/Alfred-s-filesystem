import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse";
import { groq } from "@/lib/groq";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const resumeFile = formData.get("resume") as File | null;
        const jobDescription = formData.get("jobDescription") as string | null;

        if (!resumeFile || !jobDescription) {
            return NextResponse.json(
                { error: "Missing resume or job description" },
                { status: 400 }
            );
        }

        // 1. Extract text from PDF
        const arrayBuffer = await resumeFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const pdfData = await pdf(buffer);
        const resumeText = pdfData.text;

        // 2. Semantic Analysis using Groq
        const prompt = `
            You are a Senior Technical Recruiter and ATS Optimization Expert.
            Analyze the following Resume against the Job Description.
            
            Resume Text:
            ${resumeText.substring(0, 4000)}
            
            Job Description:
            ${jobDescription.substring(0, 3000)}
            
            Perform a semantic analysis. Do NOT just look for literal word matches. 
            Consider synonyms and related technologies (e.g., if the JD asks for 'Amazon Web Services' and the resume has 'AWS', that is a MATCH).
            
            Return ONLY a JSON object with this structure:
            {
              "score": <number 0-100>,
              "matchedKeywords": [<string>, ...],
              "missingKeywords": [<string>, ...],
              "breakdown": "<brief 1-2 sentence explanation of the score>"
            }
        `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "llama-3.3-70b-versatile",
            temperature: 0.1,
            response_format: { type: "json_object" },
        });

        const content = chatCompletion.choices[0]?.message?.content || "{}";
        const result = JSON.parse(content);

        return NextResponse.json({
            score: result.score || 0,
            missingData: result.missingKeywords || [],
            details: result
        });

    } catch (error: any) {
        console.error("Analysis error:", error);
        return NextResponse.json(
            { error: "Internal server error during analysis", details: error.message },
            { status: 500 }
        );
    }
}
