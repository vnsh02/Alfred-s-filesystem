import { Groq } from "groq-sdk";

// Using hardcoded key as per existing implementation in app/api/extract/route.ts
// In production, this should be an environment variable.
const GROQ_API_KEY = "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";

export const groq = new Groq({
    apiKey: GROQ_API_KEY,
});
