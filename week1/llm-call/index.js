import Groq from "groq-sdk"
import "dotenv/config"

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function main() {
    const chatCompletion = await getGroqChatCompletion()
    console.log("testing")
    console.log(chatCompletion.choices[0]?.message?.content || "");
    //console.log(chatCompletion.choices[0]?.message?.content || "")
  }
export async function getGroqChatCompletion() {
  return groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: "hey how are you, what's my name" 
      }
    ],
    model: "openai/gpt-oss-20b",
  });
}
main()