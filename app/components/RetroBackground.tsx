export default function RetroBackground() {
  return (
    <>
      {/* CRT scanlines + vignette + conic glow + floor grid */}
      <div className="swap-crt" />
      <div className="swap-vignette" />
      <div className="swap-conic" />
      <div className="swap-grid absolute inset-0" />
    </>
  );
}
