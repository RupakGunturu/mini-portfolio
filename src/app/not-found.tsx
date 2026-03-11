export default function NotFound() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#040810",
      }}
    >
      <iframe
        src="/bughunt.html"
        style={{ width: "100%", height: "100%", border: "none", display: "block" }}
        title="404 — BUG.HUNT Game"
      />
    </div>
  );
}
