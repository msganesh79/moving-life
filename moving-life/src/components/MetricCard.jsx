import GaugeBar from "./GaugeBar";
import "./MetricCard.css";

export default function MetricCard({ icon, name, value, unit, low, high, max, delay = 0 }) {
  return (
    <div className="metric-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="metric-card__icon">{icon}</div>
      <div className="metric-card__name">{name}</div>
      <div className="metric-card__value-row">
        <span className="metric-card__value">{value}</span>
        <span className="metric-card__unit">{unit}</span>
      </div>
      <GaugeBar value={value} low={low} high={high} max={max} />
    </div>
  );
}
