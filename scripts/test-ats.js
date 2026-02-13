const atsChecker = require("@pranavraut033/ats-checker/dist/index.js").default || require("@pranavraut033/ats-checker/dist/index.js");

const resumeText = "Experienced React developer with Node.js skills.";
const jobDescription = "Looking for a React developer with Node.js and AWS experience.";

(async () => {
    try {
        const result = await atsChecker(resumeText, jobDescription);
        console.log("ATS Result:", JSON.stringify(result, null, 2));
    } catch (e) {
        console.error("Error:", e);
    }
})();
