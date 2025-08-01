// Test script for Gemini API connection
// Run this with: node test-gemini-api.js

const testGeminiAPI = async () => {
  const apiKey = process.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    console.log('❌ No API key found. Please set VITE_GEMINI_API_KEY environment variable.');
    console.log('Example: VITE_GEMINI_API_KEY=your_key_here node test-gemini-api.js');
    return;
  }

  console.log('🔑 API Key found:', apiKey.substring(0, 5) + '...' + apiKey.substring(apiKey.length - 5));
  
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
  
  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: "Hello! This is a test message to verify the Gemini API connection is working. Please respond with a simple greeting."
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
      topP: 0.8,
      topK: 40,
    },
  };

  try {
    console.log('🚀 Sending test request to Gemini API...');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', response.status, response.statusText);
      console.error('Error details:', errorText);
      return;
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const responseText = data.candidates[0].content.parts[0].text;
      console.log('✅ API Connection Successful!');
      console.log('🤖 Response:', responseText);
      console.log('📊 Usage metadata:', data.usageMetadata || 'Not available');
    } else {
      console.log('❌ Unexpected response format:', JSON.stringify(data, null, 2));
    }
    
  } catch (error) {
    console.error('❌ Network or parsing error:', error.message);
  }
};

// Run the test
testGeminiAPI(); 