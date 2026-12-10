import React from 'react';

export function FloatingSymbols() {
  const symbols = [
    { text: "y = 2x + 4", top: "8%", left: "6%", size: "32px" },
    { text: "(3, 10)", top: "18%", left: "84%", size: "36px" },
    { text: "y = ax + b", top: "72%", left: "8%", size: "34px" },
    { text: "x | y", top: "84%", left: "80%", size: "32px" },
    { text: "Δy / Δx", top: "42%", left: "92%", size: "28px" },
    { text: "(0, b)", top: "14%", left: "44%", size: "30px" },
    { text: "y = −3x + 9", top: "62%", left: "50%", size: "30px" },
    { text: "m = +2", top: "88%", left: "34%", size: "32px" }
  ];

  return (
    <div className="floating-bg-container">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.2}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}
