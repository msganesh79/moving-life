# Moving Life — Body Composition Analyzer

A React-based body composition analyzer that calculates 12+ health metrics from your weight, height, age, and gender — inspired by the Moving Life app.

---

## Project Structure

```
moving-life/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                    # React entry point
    ├── App.jsx                     # Root component, routing between form & dashboard
    ├── App.css                     # Global styles & typography
    ├── components/
    │   ├── InputForm.jsx           # Weight, height, age, gender input form
    │   ├── InputForm.css
    │   ├── BMICard.jsx             # Visual BMI scale with needle
    │   ├── BMICard.css
    │   ├── GaugeBar.jsx            # Reusable low/normal/high gauge bar
    │   ├── GaugeBar.css
    │   ├── MetricCard.jsx          # Individual metric card with gauge
    │   ├── MetricCard.css
    │   ├── TipsPanel.jsx           # Dynamic health tips per metric
    │   ├── TipsPanel.css
    │   ├── Dashboard.jsx           # Full results dashboard
    │   └── Dashboard.css
    ├── utils/
    │   └── bodyCalculations.js     # All body composition formulas
    └── data/
        └── ranges.js               # Normal ranges & health tips per metric
```

---

## Metrics Calculated

| Metric | Formula |
|--------|---------|
| BMI | weight / height² |
| Body Fat % | Deurenberg formula (BMI + age + gender) |
| Fat Mass | weight × bodyFat% |
| Lean Body Mass | weight − fatMass |
| Muscle Mass | leanBodyMass × 0.80 |
| Skeletal Muscle | Lee formula (weight + height + gender) |
| Body Water | Watson estimate (55–60% of weight) |
| Protein | leanBodyMass × 0.20 |
| Subcutaneous Fat | fatMass × 0.80 |
| Inorganic Salt | leanBodyMass × 0.05 |
| BMR | Mifflin-St Jeor equation |
| Visceral Fat Level | Derived from body fat % |
| Body Age | Age adjusted by BMI and fat deviation |

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production
```bash
npm run build
```

---

## Features

- **12+ body metrics** calculated from 4 simple inputs
- **Visual BMI scale** with animated needle
- **Gauge bars** for every metric (Low / Normal / High)
- **Body age** estimate compared to actual age
- **Smart health tips** — only shown for out-of-range metrics
- **Animated cards** with staggered reveals
- **Mobile-first** responsive design (max-width 480px)
- **Gender-specific** ranges for all metrics

---

## Tech Stack

- React 18
- Vite 5
- CSS Modules (per-component CSS files)
- Google Fonts (Outfit)
- No external UI libraries

---

## Expo Tips

- Demo with a few different inputs to show how tips change
- Show a high BMI input to trigger the red/warning states
- Show a low body fat input to show the "Needs Attention" tips
- Resize to mobile width for the cleanest look

---

*Built for FSD Project Expo. Formulas based on published bioelectrical impedance and anthropometric research.*
