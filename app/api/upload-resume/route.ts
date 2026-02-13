import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
// @ts-ignore
import pdfParse from "pdf-parse/lib/pdf-parse";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        // Extract text from PDF
        let extractedText = "";
        try {
            const data = await pdfParse(buffer);
            extractedText = data.text || "";
        } catch (pdfErr: any) {
            console.error("PDF Parse Internal Error:", pdfErr);
            return NextResponse.json({ error: "Internal PDF Parser Error: " + (pdfErr.message || String(pdfErr)) }, { status: 500 });
        }

        if (!extractedText || extractedText.trim().length === 0) {
            return NextResponse.json({ error: "No text content found in PDF. It might be an image-only PDF." }, { status: 400 });
        }

        // Save extracted text to a file
        const uploadDir = path.join(process.cwd(), "uploads", "resumes");
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const baseFileName = file.name.replace(/\.[^/.]+$/, "");
        const txtFileName = `${Date.now()}-${baseFileName}.txt`;
        const txtFilePath = path.join(uploadDir, txtFileName);

        fs.writeFileSync(txtFilePath, extractedText);

        return NextResponse.json({
            success: true,
            message: "Resume processed successfully",
            fileName: txtFileName,
            extractedText: extractedText
        });
    } catch (error: any) {
        console.error("Critical Error processing PDF:", error);
        return NextResponse.json({ error: error.message || "Critical Server Error" }, { status: 500 });
    }
}
