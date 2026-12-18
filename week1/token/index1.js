import Groq from "groq-sdk"
import "dotenv/config"

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function main() {
    const chatCompletion = await getGroqChatCompletion()
    console.log(chatCompletion.choices[0]?.message?.content || "");
    // To inspect the full response (including nested objects):
    // console.dir(chatCompletion, { depth: null });
  }
export async function getGroqChatCompletion() {
  return groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: "hey how are you, give me the resp in json format"
      }
    ],
    model: "openai/gpt-oss-20b",
  });
}
main()