import { getStatus } from "../utils/bodyCalculations";
import { tips } from "../data/ranges";
import "./TipsPanel.css";

const tipMetrics = [
  { key: "bmi",         label: "BMI",             icon: "⚖️" },
  { key: "bodyFat",     label: "Body Fat",         icon: "🔥" },
  { key: "muscleMass",  label: "Muscle Mass",      icon: "💪" },
  { key: "bodyWaterPct",label: "Body Water",       icon: "💧" },
  { key: "bmr",         label: "Metabolism (BMR)", icon: "⚡" },
  { key: "visceralFat", label: "Visceral Fat",     icon: "🫀" },
  { key: "protein",     label: "Protein",          icon: "🥩" },
  { key: "skeletalMuscle", label: "Skeletal Muscle", icon: "🦴" },
];

const statusColor = { low: "#F5A623", normal: "#00C896", high: "#FF5252" };
const statusLabel = { low: "Low", normal: "Normal", high: "High" };

export default function TipsPanel({ data, ranges }) {
  const items = tipMetrics.map(({ key, label, icon }) => {
    const r = ranges[key];
    if (!r || data[key] == null) return null;
    const status = getStatus(data[key], r.low, r.high);
    return { key, label, icon, status, tip: tips[key]?.[status] };
  }).filter(Boolean);

  const abnormal = items.filter((i) => i.status !== "normal");
  const normal   = items.filter((i) => i.status === "normal");

  return (
    <div className="tips-panel">
      {abnormal.length > 0 && (
        <>
          <div className="tips-panel__section-title tips-panel__section-title--alert">
            Needs attention ({abnormal.length})
          </div>
          {abnormal.map((item, i) => (
            <TipRow key={item.key} item={item} delay={i * 60} />
          ))}
        </>
      )}
      {normal.length > 0 && (
        <>
          <div className="tips-panel__section-title tips-panel__section-title--good">
            Healthy ({normal.length})
          </div>
          {normal.map((item, i) => (
            <TipRow key={item.key} item={item} delay={abnormal.length * 60 + i * 60} />
          ))}
        </>
      )}
    </div>
  );
}

function TipRow({ item, delay }) {
  const color = statusColor[item.status];
  return (
    <div className="tip-row" style={{ animationDelay: `${delay}ms` }}>
      <div className="tip-row__left">
        <span className="tip-row__icon">{item.icon}</span>
        <div
          className="tip-row__dot"
          style={{ background: color }}
        />
      </div>
      <div className="tip-row__body">
        <div className="tip-row__header">
          <span className="tip-row__metric">{item.label}</span>
          <span className="tip-row__badge" style={{ background: color + "22", color }}>
            {statusLabel[item.status]}
          </span>
        </div>
        <p className="tip-row__text">{item.tip}</p>
      </div>
    </div>
  );
}
