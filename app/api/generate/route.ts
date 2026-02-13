import { NextRequest, NextResponse } from "next/server";
import { groq } from "@/lib/groq";
import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

// Utility to generate PDF using Puppeteer
const generatePdf = async (html: string): Promise<Buffer> => {
    const browser = await puppeteer.launch({
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
        headless: true
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdf = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: { top: "0px", bottom: "0px", left: "0px", right: "0px" }
    });
    await browser.close();
    return Buffer.from(pdf);
};

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { originalResumeText, jobDescription, missingKeywords, aggressiveness } = body;

        // 1. AI Rewrite for Experience Section
        const experiencePrompt = `
            You are an expert resume writer. Rewrite the "Experience" section of the resume to naturally include these missing keywords: ${missingKeywords.join(", ")}.
            Focus on the Job Description: ${jobDescription.substring(0, 1000)}...

            Original Resume Text:
            ${originalResumeText.substring(0, 2000)}...

            Output ONLY the HTML for the Experience section. 
            Use this format for each job:
            <div class="entry">
                <div class="entry-header">
                    <span class="title">Role Title</span>
                    <span class="date">Dates</span>
                </div>
                <div class="company">Company Name | Location</div>
                <ul>
                    <li>Bullet point including keywords...</li>
                    <li>Another bullet point...</li>
                </ul>
            </div>
            
            Do NOT include markdown blocks. Raw HTML only.
        `;

        const expCompletion = await groq.chat.completions.create({
            messages: [{ role: "user", content: experiencePrompt }],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
        });

        const rewrittenExperience = expCompletion.choices[0]?.message?.content || "";

        // 2. AI Extract Basic Info (for the header)
        const infoPrompt = `
            Extract Name, Email, and Phone from this resume text.
            Text: ${originalResumeText.substring(0, 500)}
            
            Return JSON only:
            { "name": "...", "email": "...", "phone": "...", "links": "..." }
        `;

        const infoCompletion = await groq.chat.completions.create({
            messages: [{ role: "user", content: infoPrompt }],
            model: "llama-3.3-70b-versatile",
            temperature: 0.1,
            response_format: { type: "json_object" },
        });

        const info = JSON.parse(infoCompletion.choices[0]?.message?.content || "{}");

        // 3. AI Generate Skill Tags
        const skillsPrompt = `
            List 10-15 key skills from the resume and job description as short tags.
            Return JSON only:
            { "skills": ["React", "Node.js", ...] }
        `;

        const skillsCompletion = await groq.chat.completions.create({
            messages: [{ role: "user", content: skillsPrompt }],
            model: "llama-3.3-70b-versatile",
            temperature: 0.3,
            response_format: { type: "json_object" },
        });

        const skills = JSON.parse(skillsCompletion.choices[0]?.message?.content || "{}").skills || [];
        const skillTagsHtml = skills.map((s: string) => `<span class="skill-tag">${s}</span>`).join("");

        // 4. Load Template and Inject
        const templatePath = path.join(process.cwd(), "lib", "resume-template.html");
        let template = fs.readFileSync(templatePath, "utf-8");

        template = template.replace("VAR_NAME", info.name || "Candidate Name");
        template = template.replace("VAR_EMAIL", info.email || "email@example.com");
        template = template.replace("VAR_PHONE", info.phone || "");
        template = template.replace("VAR_LINKS", info.links || "");
        template = template.replace("VAR_EXPERIENCE_SECTION", rewrittenExperience);
        template = template.replace("VAR_SKILLS_TAGS", skillTagsHtml);

        // 5. Generate PDF
        const pdfBuffer = await generatePdf(template);

        // 6. Return PDF
        return new NextResponse(pdfBuffer as unknown as BodyInit, {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": 'attachment; filename="tailored-resume.pdf"',
            },
        });

    } catch (error: any) {
        console.error("Generation error:", error);
        return NextResponse.json(
            { error: "Internal server error during generation", details: error.message },
            { status: 500 }
        );
    }
}
