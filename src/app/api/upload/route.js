import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req) {
  const form = await req.formData();
  const file = form.get("file");

  console.log('file', file)

  if (!file) {
    return new Response("No file provided", { status: 400 });
  }

  const uploaded = await client.files.create({
    file, 
    purpose: "assistants",
  });

  return Response.json({ fileId: uploaded.id, name: file.name });
}
