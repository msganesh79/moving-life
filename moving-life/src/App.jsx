import { useState } from "react";
import InputForm from "./components/InputForm";
import Dashboard from "./components/Dashboard";
import { calculateAll } from "./utils/bodyCalculations";
import { getRanges } from "./data/ranges";
import "./App.css";

export default function App() {
  const [result, setResult] = useState(null);
  const [userInput, setUserInput] = useState(null);

  const handleAnalyze = (input) => {
    const data = calculateAll(input.weight, input.height, input.age, input.gender);
    const ranges = getRanges(input.gender);
    setUserInput(input);
    setResult({ data, ranges });
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
  };

  const handleReset = () => {
    setResult(null);
    setUserInput(null);
  };

  return (
    <div className="app-root">
      <div className="app-container">
        <header className="app-header">
          <div className="app-header__logo">
            <div className="app-header__logo-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"
                fill="white"/>
              </svg>
            </div>
            <div>
              <div className="app-header__title">Moving Life</div>
              <div className="app-header__sub">Body Composition Analyzer</div>
            </div>
          </div>
        </header>

        {!result ? (
          <InputForm onAnalyze={handleAnalyze} />
        ) : (
          <Dashboard
            data={result.data}
            ranges={result.ranges}
            userInput={userInput}
            onReset={handleReset}
          />
        )}

        <footer className="app-footer">
          <p>Results are estimates based on bioelectrical impedance formulas.</p>
          <p>Consult a healthcare professional for medical advice.</p>
        </footer>
      </div>
    </div>
  );
}
