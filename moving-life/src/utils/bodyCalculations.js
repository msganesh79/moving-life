export function calculateAll(weight, height, age, gender) {
  const hm = height / 100;
  const isMale = gender === "male";

  const bmi = parseFloat((weight / (hm * hm)).toFixed(1));

  const bodyFat = parseFloat(
    (isMale
      ? 1.2 * bmi + 0.23 * age - 16.2
      : 1.2 * bmi + 0.23 * age - 5.4
    ).toFixed(1)
  );

  const fatMass = parseFloat((weight * (bodyFat / 100)).toFixed(1));
  const leanBodyMass = parseFloat((weight - fatMass).toFixed(1));
  const muscleMass = parseFloat((leanBodyMass * 0.8).toFixed(1));

  const skeletalMuscle = parseFloat(
    (isMale
      ? 0.407 * weight + 0.267 * height - 19.2
      : 0.252 * weight + 0.473 * height - 48.3
    ).toFixed(1)
  );

  const bodyWaterKg = parseFloat((weight * (isMale ? 0.6 : 0.55)).toFixed(1));
  const bodyWaterPct = parseFloat(((bodyWaterKg / weight) * 100).toFixed(1));

  const protein = parseFloat((leanBodyMass * 0.2).toFixed(1));
  const subcutaneousFat = parseFloat((fatMass * 0.8).toFixed(1));
  const inorganicSalt = parseFloat((leanBodyMass * 0.05).toFixed(1));

  const bmr = Math.round(
    isMale
      ? 88.36 + 13.4 * weight + 4.8 * height - 5.7 * age
      : 447.6 + 9.2 * weight + 3.1 * height - 4.3 * age
  );

  const visceralFat = Math.max(
    1,
    Math.min(20, parseFloat(((bodyFat - 10) / 3).toFixed(1)))
  );

  const bodyAge = Math.round(
    age +
      (bmi - 22) * 0.5 +
      (bodyFat - (isMale ? 18 : 25)) * 0.3
  );

  return {
    bmi,
    bodyFat,
    fatMass,
    leanBodyMass,
    muscleMass,
    skeletalMuscle,
    bodyWaterKg,
    bodyWaterPct,
    protein,
    subcutaneousFat,
    inorganicSalt,
    bmr,
    visceralFat,
    bodyAge,
  };
}

export function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: "Underweight", color: "#F5A623" };
  if (bmi < 25) return { label: "Normal", color: "#27AE60" };
  if (bmi < 30) return { label: "Overweight", color: "#F5A623" };
  return { label: "Obese", color: "#E74C3C" };
}

export function getStatus(value, low, high) {
  if (value < low) return "low";
  if (value > high) return "high";
  return "normal";
}
