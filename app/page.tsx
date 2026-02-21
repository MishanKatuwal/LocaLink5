export default function Page() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "system-ui, sans-serif",
        background: "#09090B",
        color: "white",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem", color: "#F84565" }}>🎵 LocaLink</h1>
      <h2 style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>Concert Booking Platform</h2>

      <div
        style={{
          maxWidth: "600px",
          background: "#1a1a1a",
          padding: "2rem",
          borderRadius: "12px",
          border: "1px solid #333",
        }}
      >
        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          This is a React + Vite application. To run the project locally:
        </p>

        <div
          style={{
            textAlign: "left",
            background: "#0a0a0a",
            padding: "1.5rem",
            borderRadius: "8px",
            marginBottom: "1rem",
            fontFamily: "monospace",
          }}
        >
          <div style={{ marginBottom: "0.5rem", color: "#888" }}># Install dependencies</div>
          <div style={{ marginBottom: "1rem", color: "#F84565" }}>npm run install:all</div>

          <div style={{ marginBottom: "0.5rem", color: "#888" }}># Run frontend + backend</div>
          <div style={{ color: "#F84565" }}>npm run dev:all</div>
        </div>

        <div style={{ fontSize: "0.9rem", color: "#888" }}>
          <p style={{ marginBottom: "0.5rem" }}>Then access:</p>
          <p style={{ margin: "0.25rem 0" }}>
            <strong style={{ color: "#F84565" }}>Frontend:</strong> http://localhost:5173
          </p>
          <p style={{ margin: "0.25rem 0" }}>
            <strong style={{ color: "#F84565" }}>Backend:</strong> http://localhost:5000
          </p>
        </div>
      </div>

      <div style={{ marginTop: "2rem", fontSize: "0.9rem", color: "#666" }}>
        <p>
          📁 Frontend:{" "}
          <code style={{ background: "#1a1a1a", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>client/</code>
        </p>
        <p>
          ⚙️ Backend:{" "}
          <code style={{ background: "#1a1a1a", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>server/</code>
        </p>
      </div>
    </div>
  )
}
