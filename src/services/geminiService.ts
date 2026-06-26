const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

export async function generateWorkoutPlan(
  goal: string,
  fitnessLevel: string,
  daysPerWeek: number,
): Promise<string> {
  const prompt = `Create a ${daysPerWeek}-day per week workout plan for someone with goal: ${goal} and fitness level: ${fitnessLevel}. Include exercises, sets, reps, and rest time. Format it clearly.`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

export async function generateDietPlan(
  goal: string,
  weight: number,
  calories: number,
): Promise<string> {
  const prompt = `Create a diet plan for someone with goal: ${goal}, weight: ${weight}kg, target calories: ${calories}. Include breakfast, lunch, dinner, and snacks.`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}
