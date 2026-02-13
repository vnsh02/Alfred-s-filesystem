const pdfParse = require("pdf-parse/lib/pdf-parse");
const fs = require("fs");

async function test() {
    try {
        console.log("Testing pdf-parse...");
        // Just a dummy buffer, but it should trigger the initialization
        const data = await pdfParse(Buffer.from([]));
        console.log("Success (empty buffer):", data);
    } catch (err) {
        console.error("Error detected:", err);
    }
}

test();
