import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const COLORS = {
  primary: "#4CAF50",
  background: "#0A0A0F",
  card: "#1A1A2E",
  text: "#FFFFFF",
  textSecondary: "#6B6B80",
  border: "#2A2A4E",
};

const DIET_GOALS = [
  "Weight Loss",
  "Muscle Gain",
  "Maintain Weight",
  "Clean Eating",
];
const DIET_TYPES = ["No Restriction", "Vegetarian", "Vegan", "High Protein"];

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

export default function DietScreen() {
  const [selectedGoal, setSelectedGoal] = useState("");
  const [selectedDietType, setSelectedDietType] = useState("");
  const [weight, setWeight] = useState("");
  const [targetCalories, setTargetCalories] = useState("");
  const [loading, setLoading] = useState(false);
  const [dietPlan, setDietPlan] = useState("");

  const handleGenerate = async () => {
    if (!selectedGoal || !selectedDietType || !weight) {
      Alert.alert("Incomplete!", "Please fill all fields before generating.");
      return;
    }
    setLoading(true);
    setDietPlan("");
    try {
      const prompt = `Create a detailed 7-day meal plan for someone with:
- Diet Goal: ${selectedGoal}
- Diet Type: ${selectedDietType}
- Current Weight: ${weight} kg
- Target Daily Calories: ${targetCalories || "calculate based on goal"}

Include: Breakfast, Lunch, Dinner, 2 Snacks per day, calories per meal, macros breakdown, weekly grocery list, meal prep tips.`;

      const result = await callGeminiAPI(prompt);
      setDietPlan(result);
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
          <Ionicons name="nutrition" size={28} color={COLORS.primary} />
          <Text style={styles.title}>Diet Planner</Text>
          <Text style={styles.subtitle}>Personalized nutrition by AI</Text>
        </View>

        <View style={styles.formCard}>
          <ChipSelector
            label="🎯 Diet Goal"
            options={DIET_GOALS}
            selected={selectedGoal}
            onSelect={setSelectedGoal}
          />
          <ChipSelector
            label="🥗 Diet Type"
            options={DIET_TYPES}
            selected={selectedDietType}
            onSelect={setSelectedDietType}
          />

          <View style={styles.selectorGroup}>
            <Text style={styles.selectorLabel}>⚖️ Current Weight (kg)</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. 75"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="numeric"
              value={weight}
              onChangeText={setWeight}
            />
          </View>

          <View style={styles.selectorGroup}>
            <Text style={styles.selectorLabel}>
              🔥 Target Calories (optional)
            </Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. 2000 (leave blank to auto-calculate)"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="numeric"
              value={targetCalories}
              onChangeText={setTargetCalories}
            />
          </View>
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
              <Text style={styles.generateBtnText}>Creating Meal Plan...</Text>
            </>
          ) : (
            <>
              <Ionicons
                name="leaf"
                size={20}
                color="#fff"
                style={{ marginRight: 8 }}
              />
              <Text style={styles.generateBtnText}>Generate Diet Plan</Text>
            </>
          )}
        </TouchableOpacity>

        {dietPlan ? (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.resultTitle}>Your Diet Plan</Text>
            </View>
            <Text style={styles.resultText}>{dietPlan}</Text>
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
  textInput: {
    backgroundColor: "#0A0A1A",
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
  },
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
    borderColor: COLORS.primary + "44",
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  resultTitle: { fontSize: 16, fontWeight: "700", color: COLORS.primary },
  resultText: { fontSize: 13.5, color: COLORS.text, lineHeight: 22 },
});
