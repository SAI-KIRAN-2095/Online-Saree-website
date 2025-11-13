import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyByHsJau-mOBMClBdc7iexeqICDdZn9D68";
const genAI = new GoogleGenerativeAI(API_KEY);

function Generator() {
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultImage, setResultImage] = useState(null);

  const handleImageChange = (e, setImage) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image1 || !image2 || !prompt) return alert("Please upload both images and enter a prompt.");

    setLoading(true);
    setResultImage(null);

    try {
      const toBase64 = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result.split(",")[1]);
          reader.onerror = (error) => reject(error);
        });

      const base64Image1 = await toBase64(image1);
      const base64Image2 = await toBase64(image2);

      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-image" });
      const response = await model.generateContent([
        { inlineData: { mimeType: "image/png", data: base64Image1 } },
        { inlineData: { mimeType: "image/png", data: base64Image2 } },
        { text: prompt },
      ]);

      const aiPart = response.candidates[0].content.parts.find((p) => p.inlineData);
      if (aiPart) {
        setResultImage("data:image/png;base64," + aiPart.inlineData.data);
      } else {
        alert("No image returned by AI.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🔲 AI Image Generator</h2>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <input type="file" accept="image/*" onChange={(e) => handleImageChange(e, setImage1)} />
          {image1 && <img src={URL.createObjectURL(image1)} alt="Preview 1" style={{ width: "150px", marginLeft: "10px" }} />}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input type="file" accept="image/*" onChange={(e) => handleImageChange(e, setImage2)} />
          {image2 && <img src={URL.createObjectURL(image2)} alt="Preview 2" style={{ width: "150px", marginLeft: "10px" }} />}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Enter your prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            style={{ width: "40%", padding: "5px", marginBottom: "10px", borderRadius:"8px" }}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      {resultImage && (
        <div style={{ marginTop: "20px" }}>
          <h3>AI Generated Image:</h3>
          <img src={resultImage} alt="AI Result" style={{ width: "300px", borderRadius: "8px" }} />
        </div>
      )}
    </div>
  );
}

export default Generator;
