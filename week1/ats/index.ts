import Groq from "groq-sdk"
import "dotenv/config"
import { jd_schema, jd_json_schema } from "./schema"

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Replace this with the job description you want to convert
const jobDescription = `
We are hiring a Senior Backend Engineer. You will design and build scalable APIs,
mentor junior developers and own our payment services.
Requirements: 4+ years with Node.js and TypeScript, PostgreSQL, REST API design.
Nice to have: Kubernetes, Redis, AWS.
Education: B.Tech/B.E. in Computer Science or equivalent.
Salary: 25-35 LPA.
`

export async function main() {
  const chatCompletion = await getGroqChatCompletion(jobDescription)
  const content = chatCompletion.choices[0]?.message?.content || "{}"

  // Check the model's output against the zod schema
  const jd = jd_schema.parse(JSON.parse(content))
  console.log(jd)
}

export async function getGroqChatCompletion(jd: string) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "You are an HR assistant. Convert the job description the user gives you into JSON that follows the given schema. Use an empty string or empty array when a field is not mentioned.",
      },
      {
        role: "user",
        content: jd,
      },
    ],
    model: "openai/gpt-oss-20b",
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "job_description",
        schema: jd_json_schema,
        strict: true,
      },
    },
  });
}

main()
