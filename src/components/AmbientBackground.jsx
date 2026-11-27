function AmbientBackground() {
  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="ambient-glow ambient-glow-purple"></div>
      <div className="ambient-glow ambient-glow-orange"></div>
      <div className="ambient-grid"></div>
      <div className="ambient-noise"></div>
    </div>
  );
}

export default AmbientBackground;