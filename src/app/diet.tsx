import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const GOALS = ["Lose Weight", "Gain Muscle", "Maintain", "Eat Healthy"];
const CALORIES = ["1500", "1800", "2000", "2500"];

export default function DietScreen() {
  const [goal, setGoal] = useState("");
  const [weight, setWeight] = useState("");
  const [calories, setCalories] = useState("2000");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!goal || !weight) {
      Alert.alert("Missing Info", "Please select goal and enter your weight");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Create a daily diet plan for someone who weighs ${weight}kg, targets ${calories} calories/day, goal: ${goal}. Include breakfast, lunch, dinner, snacks with portions.`,
                  },
                ],
              },
            ],
          }),
        },
      );
      const data = await response.json();
      const result =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Could not generate plan.";
      setPlan(result);
    } catch {
      Alert.alert("Error", "Could not generate diet plan. Check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Diet Planner</Text>
        <Text style={styles.subtitle}>Personalized nutrition by AI</Text>
      </View>

      {/* Form Card */}
      <View style={styles.card}>
        <Text style={styles.label}>Your Goal</Text>
        <View style={styles.chipRow}>
          {GOALS.map((g) => (
            <TouchableOpacity
              key={g}
              style={[styles.chip, goal === g && styles.chipActive]}
              onPress={() => setGoal(g)}
            >
              <Text
                style={[styles.chipText, goal === g && styles.chipTextActive]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Your Weight (kg)</Text>
        <TextInput
          style={styles.input}
          value={weight}
          onChangeText={setWeight}
          keyboardType="numeric"
          placeholder="e.g. 65"
          placeholderTextColor="#3a3a50"
        />

        <Text style={styles.label}>Target Calories / Day</Text>
        <View style={styles.chipRow}>
          {CALORIES.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.chip, calories === c && styles.chipActive]}
              onPress={() => setCalories(c)}
            >
              <Text
                style={[
                  styles.chipText,
                  calories === c && styles.chipTextActive,
                ]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Generate Button */}
      <TouchableOpacity
        style={styles.btn}
        onPress={handleGenerate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <>
            <Ionicons name="nutrition-outline" size={18} color="#fff" />
            <Text style={styles.btnText}>Generate Diet Plan</Text>
          </>
        )}
      </TouchableOpacity>

      {/* Result */}
      {plan ? (
        <View style={styles.planBox}>
          <View style={styles.planHeader}>
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              color="#1D9E75"
            />
            <Text style={styles.planTitle}>Your Diet Plan</Text>
          </View>
          <Text style={styles.planText}>{plan}</Text>
        </View>
      ) : null}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0A0F" },
  content: { padding: 20, paddingTop: 60 },

  header: { alignItems: "center", marginBottom: 24 },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    marginTop: 10,
    letterSpacing: -0.5,
  },
  subtitle: { fontSize: 13, color: "#6B6B80", marginTop: 4 },

  card: {
    backgroundColor: "#111118",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
    marginTop: 16,
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#2A2A3E",
    backgroundColor: "#0A0A0F",
  },
  chipActive: { backgroundColor: "#378ADD", borderColor: "#378ADD" },
  chipText: { color: "#6B6B80", fontSize: 13, fontWeight: "500" },
  chipTextActive: { color: "#fff", fontWeight: "700" },

  input: {
    backgroundColor: "#0A0A0F",
    borderRadius: 12,
    padding: 14,
    color: "#fff",
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#2A2A3E",
  },

  btn: {
    backgroundColor: "#378ADD",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  btnText: { color: "#fff", fontSize: 15, fontWeight: "800" },

  planBox: {
    backgroundColor: "#0f1a2e",
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#1e3a5e",
  },
  planHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  planTitle: { fontSize: 16, fontWeight: "700", color: "#378ADD" },
  planText: { color: "#fff", fontSize: 13, lineHeight: 22 },
});
