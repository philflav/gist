// Native fetch is available in Node.js 18+

async function testLLM() {
    const LLM_API_URL = 'http://127.0.0.1:12434/engines/llama.cpp/v1/chat/completions';
    console.log(`Testing connection to: ${LLM_API_URL}`);

    try {
        const response = await fetch(LLM_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'ai/gemma3:latest',
                messages: [{ role: 'user', content: 'Hello' }]
            })
        });

        console.log(`Status: ${response.status} ${response.statusText}`);
        const text = await response.text();
        console.log('Response body:', text);
    } catch (error) {
        console.error('Connection failed:', error);
    }
}

testLLM();
