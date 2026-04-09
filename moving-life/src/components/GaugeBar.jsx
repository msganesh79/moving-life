import "./GaugeBar.css";

export default function GaugeBar({ value, low, high, max }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const lowPct = (low / max) * 100;
  const highPct = (high / max) * 100;

  let status = "normal";
  if (value < low) status = "low";
  else if (value > high) status = "high";

  const color = status === "normal" ? "#00C896" : status === "low" ? "#F5A623" : "#FF5252";

  return (
    <div className="gauge">
      <div className="gauge__track">
        <div
          className="gauge__zone gauge__zone--normal"
          style={{ left: `${lowPct}%`, width: `${highPct - lowPct}%` }}
        />
        <div
          className="gauge__fill"
          style={{ width: `${pct}%`, background: color }}
        />
        <div className="gauge__needle" style={{ left: `${pct}%`, background: color }} />
      </div>
      <div className="gauge__labels">
        <span>Low</span>
        <span>Normal</span>
        <span>High</span>
      </div>
      <span className={`gauge__badge gauge__badge--${status}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    </div>
  );
}
