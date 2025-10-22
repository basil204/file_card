import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.warn('Warning: GEMINI_API_KEY is not set. Set it in .env or environment variables.');
}

// Simple proxy to call Google Gemini (Generative Language API)
// Adjust endpoint/model as required. This example calls a generic endpoint and forwards the prompt.
app.post('/api/generate', async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Missing prompt' });

    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1/models/text-bison:generate?key=' + GEMINI_API_KEY, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: { text: prompt },
                temperature: 0.7,
                maxOutputTokens: 512
            })
        });

        const data = await response.json();
        return res.json(data);
    } catch (err: any) {
        console.error('Error calling Gemini API', err);
        return res.status(500).json({ error: err.message || String(err) });
    }
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
