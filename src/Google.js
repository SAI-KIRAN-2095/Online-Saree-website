import React, { useState } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Replace "YOUR_API_KEY_HERE" with your actual API key
const API_KEY = "AIzaSyDR_qYBWTYFS4GdjFBzMheJmnMbUfecBok";

// Create a new instance of the Google Generative AI client
const genAI = new GoogleGenerativeAI(API_KEY);

function Google() {
  const [userInput, setUserInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInput) return;

    setIsLoading(true);
    setAiResponse('');

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(userInput);
      const response = await result.response;
      const text = response.text();

      setAiResponse(text);
    } catch (error) {
      console.error("An error occurred:", error);
      setAiResponse("⚠️ Failed to get a response from the AI.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="google">
      <h1>AI Chat-Bot</h1><br/>
    <div>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <textarea className='form-control'
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Ask me anything..."
          style={{ width: "40%", padding: "5px", marginBottom: "10px", borderRadius:"8px" }}
        /><br/>
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Loading..." : "Send"}
        </button>
      </form>
</div>
      {/* Summary-style bullet points */}
    
          <ul className="summary-list">
            {aiResponse
              .split('*')
              .map(item => item.trim())
              .filter(item => item.length > 0)
              .slice(0, 10)
              .map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
          </ul>
    </div>
  );
}

export default Google;
