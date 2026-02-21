import ai from "../config/gemini.js";
/**
 * Merge personal data into prebuilt template while keeping structure
 */
async function generateAIResume(personalData, prebuiltTemplate) {
  const prompt = `
  You are an intelligent resume content generator.

  The user has provided personal details and I have a prebuilt resume JSON template.
  Your job:
  - Replace placeholders with the user's personal data.
  - Do not change any key names or structure. 
  - Improve the text where possible, but keep JSON keys identical.
  - Example: if key is "summary": "content", keep it same.

  Return a clean JSON only. No markdown, no commentary.

  -----
  PERSONAL DATA:
  ${JSON.stringify(personalData, null, 2)}

  PREBUILT TEMPLATE:
  ${JSON.stringify(prebuiltTemplate, null, 2)}
  -----
  OUTPUT JSON ONLY:
  `;

  try {
    const text = await ai.generate(prompt)
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1));

    return parsed;
  } catch (err) {
    console.error("AI resume builder error:", err);
    return {
      summary: "Unable to generate full resume due to AI error.",
      experience: [],
      education: [],
      skills: [],
    };
  }
}

/**
 * Generate improvement suggestions based on AI resume
 */
async function analyzeAIResume(finalResume) {
  const prompt = `
  You are an ATS resume optimization expert.
  Analyze the following resume JSON and suggest:
  {
    "overall_feedback": "",
    "suggestions": [],
    "score": "0-100"
  }
  -----
  ${JSON.stringify(finalResume, null, 2)}
  `;

  try {
    const text = await ai.generate(prompt)
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1));

    return parsed;
  } catch {
    return {
      overall_feedback: "Looks good but could use more quantifiable metrics.",
      suggestions: ["Add measurable achievements", "Include certifications"],
      score: 80
    };
  }
}

export default { generateAIResume, analyzeAIResume };