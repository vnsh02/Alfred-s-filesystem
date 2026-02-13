"use server";

import { groq } from "@/lib/groq";

export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    description: string;
    url: string;
    matchScore: number;
    status: "Pending" | "Applied" | "Interviewing" | "Offer";
    postedAt: string;
    tags: string[];
}

export async function findJobs(profile: any): Promise<Job[]> {
    // Basic defaults if profile is missing
    const skills = profile?.skills && profile.skills.length > 0 ? profile.skills : ["React", "JavaScript", "Node.js"];

    try {
        let keywords: string[] = ["Software Engineer"];

        // 1. Ask Groq for search keywords based on the profile
        if (profile) {
            const prompt = `
            Based on this candidate profile, suggest 3 specific job search keywords to find remote jobs in India.
            Profile:
            - Skills: ${skills.join(", ")}
            - Experience: ${profile.experience?.map((e: any) => e.title).join(", ") || "None"}
            
            Return ONLY a JSON array of strings, e.g. ["React Developer", "Frontend Engineer", "Next.js"].
            Do not include any other text.
            `;

            try {
                const chatCompletion = await groq.chat.completions.create({
                    messages: [{ role: "user", content: prompt }],
                    model: "llama-3.3-70b-versatile",
                    temperature: 0.1,
                    max_tokens: 100,
                    response_format: { type: "json_object" },
                });

                const content = chatCompletion.choices[0]?.message?.content;
                if (content) {
                    const parsed = JSON.parse(content);
                    keywords = Array.isArray(parsed) ? parsed : (parsed.keywords || ["Software Engineer"]);
                }
            } catch (e) {
                console.error("Groq keyword generation failed, using defaults", e);
            }
        }

        console.log("Searching for keywords:", keywords);

        // 2. Fetch jobs from Remotive (better for remote/tech)
        // We'll search for the first keyword to keep it fast.
        const searchKeyword = keywords[0] || "Developer";
        const remotiveRes = await fetch(`https://remotive.com/api/remote-jobs?search=${encodeURIComponent(searchKeyword)}&limit=50`);

        let allJobs: any[] = [];

        if (remotiveRes.ok) {
            const data = await remotiveRes.json();
            allJobs = data.jobs || [];
        }

        // Filter for "India", "Remote", "Anywhere", "Asia" or if the description mentions "India"
        // We want to be lenient to show *something* rather than nothing.
        const relevantJobs = allJobs.filter((job: any) => {
            const loc = (job.candidate_required_location || "").toLowerCase();
            const desc = (job.description || "").toLowerCase();

            // If strictly India requested
            const isIndia = loc.includes("india") || loc.includes("asia") || loc.includes("anywhere") || loc.includes("global") || desc.includes("india");

            return isIndia;
        }).slice(0, 20);

        // Fallback: If strict visual filter returned nothing, just take the top 10 remote jobs to show *something*
        const finalJobsToReturn = relevantJobs.length > 0 ? relevantJobs : allJobs.slice(0, 10);

        // 3. Format to our Job interface
        const formattedJobs: Job[] = finalJobsToReturn.map((job: any) => {
            const desc = (job.description || "").toLowerCase();
            const jobTitle = (job.title || "").toLowerCase();
            const profileSkills = (skills || []).map((s: string) => s.toLowerCase());

            // Calculate simple match score
            let matchCount = 0;
            if (profileSkills.length > 0) {
                profileSkills.forEach((s: string) => {
                    if (desc.includes(s) || jobTitle.includes(s)) matchCount++;
                });
            }

            // Base score 70, add points for matches, max 98
            // We want high scores to look good on the dashboard
            const score = Math.min(98, 70 + (matchCount * 5));

            return {
                id: job.id ? String(job.id) : Math.random().toString(),
                title: job.title,
                company: job.company_name,
                location: job.candidate_required_location || "Remote",
                salary: job.salary || "Not disclosed",
                description: job.description, // HTML content
                url: job.url,
                matchScore: score,
                status: "Pending", // Default status
                postedAt: job.publication_date,
                tags: job.tags || [],
            };
        });

        return formattedJobs;

    } catch (error) {
        console.error("Error finding jobs:", error);
        return [];
    }
}
