import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import { PageHeader, Card } from "./ui.jsx";

// Wheel geometry (px)
const SIZE = 480;
const CENTER = SIZE / 2;
const OUTER_RADIUS = 216;
const INNER_RADIUS = 92;
const TEXT_RADIUS = (OUTER_RADIUS + INNER_RADIUS) / 2 + 6;
const SLOTS = 12;

const angleDeg = (i) => -90 + i * (360 / SLOTS);
const angleRad = (i) => (Math.PI / 180) * angleDeg(i);

function FocusWheel() {
  const [outer, setOuter] = useState(Array(SLOTS).fill(""));
  const [inner, setInner] = useState("");
  const wheelRef = useRef(null);

  const updateOuter = (index, value) =>
    setOuter((prev) => prev.map((s, i) => (i === index ? value : s)));

  const handleDownload = async () => {
    if (!wheelRef.current) return;
    const canvas = await html2canvas(wheelRef.current, { backgroundColor: "#ffffff", scale: 2 });
    const link = document.createElement("a");
    link.download = "focus-wheel.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const clear = () => {
    setOuter(Array(SLOTS).fill(""));
    setInner("");
  };

  return (
    <div>
      <PageHeader eyebrow="Other" title="Focus Wheel">
        Write your goal in the center, then twelve believable statements around it that move you
        toward it — starting at 12 o'clock and going clockwise.
      </PageHeader>

      <div className="layout-sidebar">
        <Card title="Statements">
          <div className="form">
            <label className="field">
              <span className="field__label">Center — your desired feeling or goal</span>
              <input className="input" value={inner} onChange={(e) => setInner(e.target.value)} placeholder="e.g. I feel secure about retirement" />
            </label>
            <div className="field">
              <span className="field__label">Around the wheel</span>
              {outer.map((s, i) => (
                <div className="input-group" key={i}>
                  <span className="input-group__prefix small">{i === 0 ? 12 : i}</span>
                  <input
                    className="input"
                    style={{ paddingLeft: 34 }}
                    value={s}
                    onChange={(e) => updateOuter(i, e.target.value)}
                    placeholder={`Statement ${i + 1}`}
                    aria-label={`Statement at ${i === 0 ? 12 : i} o'clock`}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn--primary" onClick={handleDownload}>
                Download PNG
              </button>
              <button className="btn btn--ghost" onClick={clear}>
                Clear
              </button>
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ overflowX: "auto", display: "flex", justifyContent: "center" }}>
            <div ref={wheelRef} style={{ position: "relative", width: SIZE, height: SIZE, flex: "none", background: "#fff" }}>
              {/* Outer ring */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  left: CENTER - OUTER_RADIUS,
                  top: CENTER - OUTER_RADIUS,
                  width: OUTER_RADIUS * 2,
                  height: OUTER_RADIUS * 2,
                  borderRadius: "50%",
                  border: "3px solid #0f4c81",
                  background: "radial-gradient(circle, #f4f8fc 0%, #e6eff8 100%)",
                }}
              />

              {/* Spokes between segments */}
              {Array.from({ length: SLOTS }).map((_, i) => (
                <div
                  key={`spoke-${i}`}
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: CENTER,
                    top: CENTER,
                    width: OUTER_RADIUS - INNER_RADIUS,
                    height: 1,
                    background: "#b9cbe0",
                    transformOrigin: "0 0",
                    transform: `rotate(${angleDeg(i) + 15}deg) translateX(${INNER_RADIUS}px)`,
                  }}
                />
              ))}

              {/* Inner circle */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  left: CENTER - INNER_RADIUS,
                  top: CENTER - INNER_RADIUS,
                  width: INNER_RADIUS * 2,
                  height: INNER_RADIUS * 2,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #14a38b, #0f4c81)",
                  boxShadow: "0 4px 14px rgba(15, 76, 129, 0.3)",
                }}
              />

              {/* Outer statements */}
              {outer.map((sentence, i) => {
                const a = angleRad(i);
                return (
                  <div
                    key={`txt-${i}`}
                    style={{
                      position: "absolute",
                      left: CENTER + TEXT_RADIUS * Math.cos(a),
                      top: CENTER + TEXT_RADIUS * Math.sin(a),
                      transform: "translate(-50%, -50%)",
                      width: 92,
                      textAlign: "center",
                      fontSize: 11.5,
                      lineHeight: 1.25,
                      color: sentence ? "#172033" : "#a3b1c4",
                      wordBreak: "break-word",
                    }}
                  >
                    {sentence || (i === 0 ? 12 : i)}
                  </div>
                );
              })}

              {/* Center statement */}
              <div
                style={{
                  position: "absolute",
                  left: CENTER,
                  top: CENTER,
                  transform: "translate(-50%, -50%)",
                  width: INNER_RADIUS * 1.6,
                  textAlign: "center",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#fff",
                  wordBreak: "break-word",
                  lineHeight: 1.3,
                }}
              >
                {inner || "Your goal"}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default FocusWheel;
