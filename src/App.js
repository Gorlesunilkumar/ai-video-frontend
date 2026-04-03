import { useState, useEffect } from "react";
import "./App.css";

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1518770660439-4636190af475",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
];

function App() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [currentImage, setCurrentImage] = useState(0);

  // 🔄 Background slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // 🚀 FINAL HANDLE FUNCTION
  const handleGenerate = async () => {
    if (!text.trim()) {
      alert("Please enter something!");
      return;
    }

    setLoading(true);
    setVideoUrl("");

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000);

      const res = await fetch(
        "https://ai-video-backend-4.onrender.com/generate-video",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ text }),
          signal: controller.signal
        }
      );

      clearTimeout(timeout);

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();
      console.log("API Response:", data);

      if (data.videoUrl) {
        setVideoUrl(data.videoUrl);
      } else {
        alert("No video found");
      }

    } catch (error) {
      console.error("ERROR:", error);

      alert(
        "⚠️ Server is waking up (Render free tier).\nPlease wait 20 seconds and click Generate again."
      );
    }

    setLoading(false);
  };

  return (
    <div
      className="app"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <div className="overlay">

        <div className="hero">

          {/* LOGO */}
          <div className="logo-container">
            <div className="logo-box">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path d="M3 5h18v14H3z" stroke="white" strokeWidth="2"/>
                <path d="M10 9l5 3-5 3V9z" fill="white"/>
              </svg>
            </div>
            <h1 className="title">AI Video Studio</h1>
          </div>

          <p className="tagline">
            Create cinematic AI videos instantly
          </p>

          {/* INPUT */}
          <div className="input-box">
            <textarea
              placeholder="Describe your video idea..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button onClick={handleGenerate} disabled={loading}>
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          {/* LOADING */}
          {loading && (
            <p className="loading">⚡ Generating video... please wait</p>
          )}

          {/* VIDEO */}
          {videoUrl && (
            <div className="video-container">
              <video
                controls
                autoPlay
                muted
                preload="metadata"
                width="400"
              >
                <source src={videoUrl} type="video/mp4" />
              </video>

              <a href={videoUrl} download>
                <button className="download-btn">Download Video</button>
              </a>
            </div>
          )}

        </div>

        {/* FOOTER */}
        <div className="footer">
          Developed by G. Sunil Kumar | Videos by Pexels
        </div>

      </div>
    </div>
  );
}

export default App;