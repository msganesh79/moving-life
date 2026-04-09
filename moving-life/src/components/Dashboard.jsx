import MetricCard from "./MetricCard";
import BMICard from "./BMICard";
import TipsPanel from "./TipsPanel";
import "./Dashboard.css";

const metrics = (d, r) => [
  { key: "muscleMass",    icon: "💪", name: "Muscle Mass",      unit: "kg",   ...r.muscleMass },
  { key: "bodyFat",       icon: "🔥", name: "Body Fat",         unit: "%",    ...r.bodyFat },
  { key: "skeletalMuscle",icon: "🦴", name: "Skeletal Muscle",  unit: "kg",   ...r.skeletalMuscle },
  { key: "bodyWaterPct",  icon: "💧", name: "Body Water",       unit: "%",    ...r.bodyWaterPct },
  { key: "protein",       icon: "🥩", name: "Protein",          unit: "kg",   ...r.protein },
  { key: "leanBodyMass",  icon: "🏃", name: "Lean Body Mass",   unit: "kg",   ...r.leanBodyMass },
  { key: "bmr",           icon: "⚡", name: "BMR",              unit: "kcal", ...r.bmr },
  { key: "visceralFat",   icon: "🫀", name: "Visceral Fat",     unit: "lvl",  ...r.visceralFat },
  { key: "inorganicSalt", icon: "🧂", name: "Inorganic Salt",   unit: "kg",   ...r.inorganicSalt },
  { key: "subcutaneousFat",icon:"🫧", name: "Subcutaneous Fat", unit: "kg",   ...r.subcutaneousFat },
  { key: "fatMass",       icon: "⚖️", name: "Fat Mass",         unit: "kg",   ...r.fatMass },
  { key: "bodyWaterKg",   icon: "🌊", name: "Body Water",       unit: "L",    low: d.bodyWaterKg * 0.85, high: d.bodyWaterKg * 1.15, max: d.bodyWaterKg * 1.5 },
];

export default function Dashboard({ data, ranges, userInput, onReset }) {
  const ageDiff = data.bodyAge - userInput.age;
  const ageColor = ageDiff > 2 ? "#FF5252" : ageDiff < -2 ? "#00C896" : "#F5A623";
  const ageDesc =
    ageDiff > 0
      ? `${ageDiff} yrs older than actual`
      : ageDiff < 0
      ? `${Math.abs(ageDiff)} yrs younger than actual`
      : "Matches your actual age";

  return (
    <div className="dashboard">
      <div className="dashboard__profile">
        <div className="dashboard__avatar">
          {userInput.gender === "male" ? "♂" : "♀"}
        </div>
        <div>
          <div className="dashboard__profile-stats">
            <span>{userInput.weight} kg</span>
            <span className="sep">·</span>
            <span>{userInput.height} cm</span>
            <span className="sep">·</span>
            <span>{userInput.age} yrs</span>
          </div>
          <div className="dashboard__profile-label">
            {userInput.gender === "male" ? "Male" : "Female"}
          </div>
        </div>
        <button className="reset-btn" onClick={onReset}>Edit</button>
      </div>

      <div className="body-age-row">
        <div className="body-age-card">
          <div className="body-age-card__icon">🧬</div>
          <div>
            <div className="body-age-card__label">Body Age</div>
            <div className="body-age-card__value" style={{ color: ageColor }}>
              {data.bodyAge}
            </div>
            <div className="body-age-card__desc">{ageDesc}</div>
          </div>
        </div>
        <div className="body-age-card body-age-card--alt">
          <div className="body-age-card__icon">🔢</div>
          <div>
            <div className="body-age-card__label">BMR</div>
            <div className="body-age-card__value" style={{ color: "#00C896" }}>
              {data.bmr}
            </div>
            <div className="body-age-card__desc">kcal / day at rest</div>
          </div>
        </div>
      </div>

      <BMICard bmi={data.bmi} />

      <div className="section-label">Body Composition</div>
      <div className="metrics-grid">
        {metrics(data, ranges).map(({ key, icon, name, unit, low, high, max }, i) => (
          <MetricCard
            key={key + i}
            icon={icon}
            name={name}
            value={data[key]}
            unit={unit}
            low={low}
            high={high}
            max={max}
            delay={i * 40}
          />
        ))}
      </div>

      <div className="section-label">Health Tips & Recommendations</div>
      <TipsPanel data={data} ranges={ranges} />
    </div>
  );
}
