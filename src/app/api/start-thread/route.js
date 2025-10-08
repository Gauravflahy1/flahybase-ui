// import { NextResponse } from 'next/server';
// import OpenAI from "openai";

// import fs from 'fs';
// import path from 'path';

// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// export async function GET() {
//   try {
//     const filePath = path.join(process.cwd(), 'public', 'example.pdf');
//     const fileStream = fs.createReadStream(filePath);

//     // Upload file for assistants
//     const file = await openai.files.create({
//       file: fileStream,
//       purpose: 'assistants',
//     });

//     // Create thread
//     const thread = await openai.beta.threads.create();

//     // Add initial user message with file
//     await openai.beta.threads.messages.create(thread.id, {
//       role: 'user',
//       content: 'Please summarize this document.',
//     });

//     // Run assistant
//     const run = await openai.beta.threads.runs.create(thread.id, {
//       assistant_id: 'asst_abc123',
//     });

//     // Poll until complete
//     let runStatus;
//     do {
//       await new Promise((r) => setTimeout(r, 2000));
//       runStatus = await openai.beta.threads.runs.retrieve(thread.id, run.id);
//     } while (runStatus.status !== 'completed');

//     // Fetch messages
//     const messages = await openai.beta.threads.messages.list(thread.id);
//     const assistantMsg = messages.data.find((m) => m.role === 'assistant');

//     return NextResponse.json({
//       thread_id: thread.id,
//       response: assistantMsg?.content[0]?.text?.value ?? 'No response found.',
//     });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
//   }
// }

import { NextResponse } from 'next/server';
import OpenAI from "openai";
import fs from 'fs';
import path from 'path';

export async function GET() {
    try {
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const response = await openai.responses.create({
            model: "gpt-4o-mini",
            input: [
                {
                    role: "user",
                    content: [
                        {
                            type: "input_file",
                            file_url: "https://sample-files.com/downloads/documents/pdf/fillable-form.pdf",
                        },
                        {
                            type: "input_text",
                            text: "Take this pdf as a source of truth and elaborate it",
                        },
                    ],
                },
            ],
        });
        console.log("console.log(response.output_text);", response);
        return NextResponse.json({
            summary: response,
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.message || 'Something went wrong' }, { status: 500 });
    }
}
