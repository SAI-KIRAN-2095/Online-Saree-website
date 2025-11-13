import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyDR_qYBWTYFS4GdjFBzMheJmnMbUfecBok";
const genAI = new GoogleGenerativeAI(API_KEY);

function Imagetotext() {
  const [captionPoints, setCaptionPoints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userText, setUserText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile || !userText) return alert("Please provide image and prompt!");

    setLoading(true);
    setCaptionPoints([]);

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64Image = reader.result.split(",")[1];

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent([
          {
            inlineData: { mimeType: "image/jpeg", data: base64Image },
          },
          { text: `${userText} ` },
        ]);

      
        const text = result.response.text();
const paragraph = text
  .replace(/\*|•|·|●|-/g, "") // remove bullets
  .replace(/\n+/g, " ")        // replace line breaks with spaces
 
  .replace(/\s\s+/g, " ")      // collapse multiple spaces
  .trim();

// Set as a single paragraph
setCaptionPoints([paragraph]);
      } catch (error) {
        console.error("Error:", error);
        setCaptionPoints(["⚠️ Failed to generate caption."]);
      } finally {
        setLoading(false);
      }
    };

    reader.readAsDataURL(imageFile);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🖼️ Image To Text AI Generator</h2>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{ marginBottom: "10px" }}
        />
        <br />
        {imagePreview && (
          <img
            src={imagePreview}
            alt="Preview"
            style={{ width: "300px", marginBottom: "10px", borderRadius: "8px" }}
          />
        )}
        <br />
        <textarea
          type="text"
          placeholder="Enter your text prompt"
          value={userText}
          onChange={(e) => setUserText(e.target.value)}
          style={{ width: "40%", padding: "5px", marginBottom: "10px", borderRadius:"8px" }}
        />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>
      <ul style={{ margin: "10px 310px 10px 310px",border:"solid pink 2px",borderRadius:"20px", padding:"10px", textAlign: "center", display: "inline-block" }}>
        {loading
          ? "Processing..."
          : captionPoints.map((points, idx) => <li key={idx}>{points}</li>)}
      </ul>
    </div>
  );
}

export default Imagetotext;
