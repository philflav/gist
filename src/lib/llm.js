export async function summarizeText(text, maxWords = 500) {
    // Default to Groq Cloud endpoint
    const LLM_API_URL = process.env.LLM_API_URL || 'https://api.groq.com/openai/v1/chat/completions';
    // Use Llama 3.1 8B Instant model on Groq
    const MODEL = process.env.LLM_MODEL || 'llama-3.1-8b-instant';
    const API_KEY = process.env.GROQ_API_KEY;

    if (!API_KEY && LLM_API_URL.includes('groq.com')) {
        return 'Error: Missing GROQ_API_KEY environment variable. Please add it to your .env file.';
    }

    // Determine if we should use Ollama format or OpenAI format
    // Groq uses OpenAI format.
    const isOllama = LLM_API_URL.includes('/api/generate') || LLM_API_URL.includes('/api/chat');

    const promptText = `Summarize the following text in ${maxWords} words or less:\n\n${text}`;

    const payload = isOllama
        ? {
            model: MODEL,
            prompt: promptText,
            stream: false,
        }
        : {
            model: MODEL,
            messages: [
                { role: 'system', content: 'You are a helpful assistant that summarizes text.' },
                { role: 'user', content: promptText }
            ],
        };

    try {
        const headers = {
            'Content-Type': 'application/json',
        };

        if (API_KEY) {
            headers['Authorization'] = `Bearer ${API_KEY}`;
        }

        const response = await fetch(LLM_API_URL, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`LLM API error: ${response.status} ${response.statusText} - ${errorText}`);
        }

        const data = await response.json();

        if (isOllama) {
            return data.response;
        } else {
            // OpenAI format
            return data.choices?.[0]?.message?.content || 'No summary returned.';
        }
    } catch (error) {
        console.error('Error summarizing text:', error);
        return `Failed to generate summary. Error: ${error.message}`;
    }
}
