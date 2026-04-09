export function getRanges(gender) {
  const isMale = gender === "male";
  return {
    bmi:             { low: 18.5, high: 24.9, max: 40 },
    bodyFat:         { low: isMale ? 8 : 15,  high: isMale ? 20 : 30, max: 50 },
    fatMass:         { low: 5,   high: isMale ? 18 : 22, max: 50 },
    leanBodyMass:    { low: isMale ? 45 : 35, high: isMale ? 70 : 55, max: 90 },
    muscleMass:      { low: isMale ? 33 : 24, high: isMale ? 44 : 35, max: 70 },
    skeletalMuscle:  { low: isMale ? 29 : 20, high: isMale ? 40 : 30, max: 60 },
    bodyWaterPct:    { low: isMale ? 50 : 45, high: isMale ? 65 : 60, max: 80 },
    protein:         { low: isMale ? 10 : 7,  high: isMale ? 16 : 12, max: 25 },
    subcutaneousFat: { low: 4,   high: isMale ? 14 : 20, max: 40 },
    inorganicSalt:   { low: 2,   high: isMale ? 5 : 4,   max: 8  },
    bmr:             { low: isMale ? 1500 : 1200, high: isMale ? 2200 : 1700, max: 3000 },
    visceralFat:     { low: 1,   high: 9,  max: 20 },
  };
}

export const tips = {
  bmi: {
    low:    "You are underweight. Increase caloric intake with nutrient-dense foods like nuts, whole grains, dairy, and lean proteins. Aim for 300–500 extra kcal/day.",
    normal: "Your BMI is in the healthy range. Maintain it with balanced meals and regular physical activity.",
    high:   "Your BMI is elevated. Focus on a 300–500 kcal deficit per day, increase fiber, cut sugary drinks, and aim for 150 min of cardio weekly.",
  },
  bodyFat: {
    low:    "Body fat is critically low. Fat supports hormone production and organ protection. Add healthy fats: avocados, olive oil, nuts, and fatty fish.",
    normal: "Body fat percentage is ideal. Maintain with consistent strength training and balanced macros.",
    high:   "High body fat increases risk of cardiovascular disease. Prioritize compound exercises (squats, deadlifts), cardio, and reduce refined carbs.",
  },
  muscleMass: {
    low:    "Low muscle mass. Start progressive resistance training 3–4x per week. Consume 1.6–2.2g of protein per kg of body weight daily.",
    normal: "Great muscle mass! Continue resistance training and ensure enough sleep (7–9 hrs) for recovery and growth.",
    high:   "Excellent muscle development. Keep training consistently and ensure adequate protein and micronutrients.",
  },
  bodyWaterPct: {
    low:    "You appear dehydrated. Drink 8–10 glasses of water daily. Limit caffeine and alcohol. Eat water-rich foods like cucumber and watermelon.",
    normal: "Hydration levels are healthy. Continue drinking water consistently throughout the day.",
    high:   "High water retention may suggest excess sodium or kidney issues. Reduce salt, increase potassium-rich foods, and consult a doctor if persistent.",
  },
  bmr: {
    low:    "Your resting metabolism is low. Build muscle through resistance training — muscle burns more calories at rest. Avoid crash diets that slow metabolism further.",
    normal: "Your metabolic rate is in a healthy range. Fuel it with regular meals and don't skip breakfast.",
    high:   "Your body burns more calories at rest. Ensure you eat enough to avoid unintentional weight loss.",
  },
  visceralFat: {
    low:    "Visceral fat is at a healthy level. Maintain with aerobic exercise and a Mediterranean-style diet.",
    normal: "Visceral fat is well managed. Keep it with regular activity and limiting alcohol and trans fats.",
    high:   "Elevated visceral fat is a serious health risk. Prioritize daily cardio (brisk walking, cycling), eliminate sugary beverages, and reduce stress — cortisol directly increases visceral fat.",
  },
  protein: {
    low:    "Protein stores are low. Eat high-protein foods: eggs, chicken breast, Greek yogurt, lentils, and tofu. Aim for 1.6g/kg body weight daily.",
    normal: "Protein levels are healthy. Keep a high-protein diet to preserve lean mass, especially during fat loss.",
    high:   "Protein is well stored. Ensure kidneys are healthy if consistently very high. Vary protein sources.",
  },
  skeletalMuscle: {
    low:    "Skeletal muscle is low. This affects posture and metabolic health. Begin strength training focusing on compound movements: squats, rows, bench press.",
    normal: "Skeletal muscle mass is in a good range. Continue training with progressive overload.",
    high:   "Strong skeletal muscles support joint health and longevity. Keep up the great work.",
  },
};
