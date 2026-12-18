import * as z from "zod"

export const jd_schema = z.strictObject({
    role: z.string(),
    preferred_skills: z.array(z.string()),
    required_skills: z.array(z.string()),
    experience: z.string(),
    education_qual: z.string(),
    key_responsibilities: z.array(z.string()),
    salary: z.string(),
})

export type JD = z.infer<typeof jd_schema>

// JSON Schema version of jd_schema, to send to the model
export const jd_json_schema = z.toJSONSchema(jd_schema)
