import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const COLORS = {
  primary: "#FF6B35",
  background: "#0A0A0F",
  card: "#1A1A2E",
  text: "#FFFFFF",
  textSecondary: "#6B6B80",
  border: "#2A2A4E",
  success: "#4CAF50",
};

const FITNESS_GOALS = ["Weight Loss", "Muscle Gain", "Endurance", "Stay Fit"];
const FITNESS_LEVELS = ["Beginner", "Intermediate", "Advanced"];
const DAYS_OPTIONS = ["3", "4", "5", "6"];

async function callGeminiAPI(prompt: string): Promise<string> {
  const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!API_KEY) throw new Error("API key missing! Check your .env file");

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    },
  );

  if (!response.ok) throw new Error(`API Error: ${response.status}`);
  const data = await response.json();
  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response received"
  );
}

export default function WorkoutScreen() {
  const [selectedGoal, setSelectedGoal] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedDays, setSelectedDays] = useState("");
  const [loading, setLoading] = useState(false);
  const [workoutPlan, setWorkoutPlan] = useState("");

  const handleGenerate = async () => {
    if (!selectedGoal || !selectedLevel || !selectedDays) {
      Alert.alert(
        "Incomplete!",
        "Please select all options before generating.",
      );
      return;
    }
    setLoading(true);
    setWorkoutPlan("");
    try {
      const prompt = `Create a detailed ${selectedDays}-day per week workout plan for someone with:
- Fitness Goal: ${selectedGoal}
- Fitness Level: ${selectedLevel}
- Days Available: ${selectedDays} days per week
Include: weekly schedule, exercises with sets/reps/rest, warm-up and cool-down, goal-specific tips.`;

      const result = await callGeminiAPI(prompt);
      setWorkoutPlan(result);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const ChipSelector = ({
    label,
    options,
    selected,
    onSelect,
  }: {
    label: string;
    options: string[];
    selected: string;
    onSelect: (v: string) => void;
  }) => (
    <View style={styles.selectorGroup}>
      <Text style={styles.selectorLabel}>{label}</Text>
      <View style={styles.chipRow}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.chip, selected === opt && styles.chipSelected]}
            onPress={() => onSelect(opt)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.chipText,
                selected === opt && styles.chipTextSelected,
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Ionicons name="barbell" size={28} color={COLORS.primary} />
          <Text style={styles.title}>Workout Planner</Text>
          <Text style={styles.subtitle}>AI will build your perfect plan</Text>
        </View>

        <View style={styles.formCard}>
          <ChipSelector
            label="🎯 Fitness Goal"
            options={FITNESS_GOALS}
            selected={selectedGoal}
            onSelect={setSelectedGoal}
          />
          <ChipSelector
            label="💪 Fitness Level"
            options={FITNESS_LEVELS}
            selected={selectedLevel}
            onSelect={setSelectedLevel}
          />
          <ChipSelector
            label="📅 Days Per Week"
            options={DAYS_OPTIONS}
            selected={selectedDays}
            onSelect={setSelectedDays}
          />
        </View>

        <TouchableOpacity
          style={[styles.generateBtn, loading && { opacity: 0.7 }]}
          onPress={handleGenerate}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <>
              <ActivityIndicator
                color="#fff"
                size="small"
                style={{ marginRight: 10 }}
              />
              <Text style={styles.generateBtnText}>Generating Plan...</Text>
            </>
          ) : (
            <>
              <Ionicons
                name="flash"
                size={20}
                color="#fff"
                style={{ marginRight: 8 }}
              />
              <Text style={styles.generateBtnText}>Generate Workout Plan</Text>
            </>
          )}
        </TouchableOpacity>

        {workoutPlan ? (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={COLORS.success}
              />
              <Text style={styles.resultTitle}>Your Workout Plan</Text>
            </View>
            <Text style={styles.resultText}>{workoutPlan}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingBottom: 50 },
  header: { alignItems: "center", marginBottom: 28, marginTop: 8 },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.text, marginTop: 10 },
  subtitle: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
    gap: 20,
  },
  selectorGroup: { gap: 10 },
  selectorLabel: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  chipSelected: {
    backgroundColor: COLORS.primary + "22",
    borderColor: COLORS.primary,
  },
  chipText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: "600" },
  chipTextSelected: { color: COLORS.primary },
  generateBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  generateBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  resultCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.success + "44",
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  resultTitle: { fontSize: 16, fontWeight: "700", color: COLORS.success },
  resultText: { fontSize: 13.5, color: COLORS.text, lineHeight: 22 },
});
