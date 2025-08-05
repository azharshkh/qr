// src/App.jsx
import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function App() {
  const [text, setText] = useState("");
  const [downloadUrl, setDownloadUrl] = useState(null);

  const generateDownload = () => {
    const canvas = document.getElementById("qr-code");
    if (!canvas) return;

    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    setDownloadUrl(pngUrl);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f0f4f8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          textAlign: "center",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <h1 style={{ color: "#1a202c", marginBottom: "20px" }}>
          QR Code Generator
        </h1>
        <input
          type="text"
          placeholder="Enter text or URL..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            marginBottom: "20px",
            border: "1px solid #ccc",
          }}
        />
        <div
          style={{
            marginBottom: "20px",
            padding: "10px",
            background: "#f9fafb",
            borderRadius: "8px",
          }}
        >
          {text ? (
            <QRCodeCanvas
              id="qr-code"
              value={text}
              size={180}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
              includeMargin={true}
            />
          ) : (
            <p style={{ color: "#888" }}>QR code will appear here</p>
          )}
        </div>
        <button
          onClick={generateDownload}
          disabled={!text}
          style={{
            backgroundColor: text ? "#2b6cb0" : "#ccc",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: text ? "pointer" : "not-allowed",
          }}
        >
          Generate & Download
        </button>
        {downloadUrl && (
          <a
            href={downloadUrl}
            download="qr-code.png"
            style={{
              display: "block",
              marginTop: "10px",
              color: "#2b6cb0",
              fontSize: "14px",
            }}
          >
            Click here if download doesn't start
          </a>
        )}
      </div>
    </div>
  );
}
