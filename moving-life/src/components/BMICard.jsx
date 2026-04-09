import "./BMICard.css";

const zones = [
  { label: "Underweight", max: 18.5, color: "#4FC3F7" },
  { label: "Normal",      max: 24.9, color: "#00C896" },
  { label: "Overweight",  max: 29.9, color: "#F5A623" },
  { label: "Obese",       max: 40,   color: "#FF5252" },
];

function getBMIInfo(bmi) {
  if (bmi < 18.5) return zones[0];
  if (bmi < 25)   return zones[1];
  if (bmi < 30)   return zones[2];
  return zones[3];
}

export default function BMICard({ bmi }) {
  const info = getBMIInfo(bmi);
  const needlePct = Math.min(100, Math.max(0, ((bmi - 10) / 30) * 100));

  return (
    <div className="bmi-card">
      <div className="bmi-card__left">
        <div className="bmi-card__label">BMI</div>
        <div className="bmi-card__value">{bmi}</div>
        <div className="bmi-card__badge" style={{ background: info.color + "22", color: info.color }}>
          {info.label}
        </div>
      </div>
      <div className="bmi-card__right">
        <div className="bmi-bar">
          {zones.map((z, i) => (
            <div key={i} className="bmi-bar__zone" style={{ background: z.color, flex: i === 3 ? 2 : 1 }}>
              <span className="bmi-bar__zone-label">{z.label}</span>
            </div>
          ))}
          <div className="bmi-bar__needle" style={{ left: `${needlePct}%` }} />
        </div>
        <div className="bmi-scale-labels">
          <span>10</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
        </div>
      </div>
    </div>
  );
}
