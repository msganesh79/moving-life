import { useState } from "react";
import "./InputForm.css";

export default function InputForm({ onAnalyze }) {
  const [form, setForm] = useState({
    weight: "",
    height: "",
    age: "",
    gender: "male",
  });
  const [errors, setErrors] = useState({});

  const handle = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.weight || form.weight < 30 || form.weight > 250)
      e.weight = "Enter a valid weight (30–250 kg)";
    if (!form.height || form.height < 100 || form.height > 250)
      e.height = "Enter a valid height (100–250 cm)";
    if (!form.age || form.age < 10 || form.age > 100)
      e.age = "Enter a valid age (10–100)";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    onAnalyze({
      weight: parseFloat(form.weight),
      height: parseFloat(form.height),
      age: parseFloat(form.age),
      gender: form.gender,
    });
  };

  return (
    <div className="input-card">
      <div className="input-card__header">
        <div className="pulse-ring" />
        <span className="input-card__subtitle">Enter your measurements</span>
      </div>

      <div className="input-grid">
        {[
          { name: "weight", label: "Weight", unit: "kg", placeholder: "70", min: 30, max: 250 },
          { name: "height", label: "Height", unit: "cm", placeholder: "170", min: 100, max: 250 },
          { name: "age",    label: "Age",    unit: "yrs", placeholder: "25", min: 10, max: 100 },
        ].map(({ name, label, unit, placeholder }) => (
          <div className="field" key={name}>
            <label className="field__label">{label}</label>
            <div className="field__input-wrap">
              <input
                type="number"
                name={name}
                value={form[name]}
                onChange={handle}
                placeholder={placeholder}
                className={`field__input ${errors[name] ? "field__input--error" : ""}`}
              />
              <span className="field__unit">{unit}</span>
            </div>
            {errors[name] && <span className="field__error">{errors[name]}</span>}
          </div>
        ))}

        <div className="field">
          <label className="field__label">Gender</label>
          <div className="gender-toggle">
            {["male", "female"].map((g) => (
              <button
                key={g}
                className={`gender-btn ${form.gender === g ? "gender-btn--active" : ""}`}
                onClick={() => setForm((f) => ({ ...f, gender: g }))}
              >
                {g === "male" ? "♂ Male" : "♀ Female"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button className="analyze-btn" onClick={submit}>
        <span>Analyze My Body</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
