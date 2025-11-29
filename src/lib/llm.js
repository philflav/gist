export async function summarizeText(text, maxWords = 500) {
    // Default to the Docker Model Runner endpoint
    const LLM_API_URL = process.env.LLM_API_URL || 'http://127.0.0.1:12434/engines/llama.cpp/v1/chat/completions';
    const MODEL = 'ai/gemma3:latest';

    // Determine if we should use Ollama format or OpenAI format
    // Ollama uses /api/generate or /api/chat. Docker Model Runner uses /v1/chat/completions (OpenAI format).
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
        const response = await fetch(LLM_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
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
