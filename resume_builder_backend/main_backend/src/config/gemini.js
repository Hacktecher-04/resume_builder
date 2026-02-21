const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

async function generate(prompt) {
  try {
    const result = await model.generateContent(prompt);
    if (!result.response){
      throw new Error("AI generation failed");
    }
    const response = await result.response;
    const text = response.text();
    return text;
  } catch (err) {
    console.log(err)
    throw new Error("AI generation failed");
  }
}

module.exports = { generate };