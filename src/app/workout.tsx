import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const GOALS = ["Weight Loss", "Muscle Gain", "Endurance", "Stay Fit"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export default function WorkoutScreen() {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [days, setDays] = useState("3");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!goal || !level) {
      Alert.alert("Missing Info", "Please select goal and fitness level");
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
                    text: `Create a ${days}-day/week workout plan for ${level} level with goal: ${goal}. Be specific with exercises, sets, reps.`,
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
      Alert.alert("Error", "Could not generate plan. Check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="barbell-outline" size={32} color="#378ADD" />
        <Text style={styles.title}>Workout Planner</Text>
        <Text style={styles.subtitle}>AI will build your perfect plan</Text>
      </View>

      {/* Form Card */}
      <View style={styles.card}>
        <Text style={styles.label}>Fitness Goal</Text>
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

        <Text style={styles.label}>Fitness Level</Text>
        <View style={styles.chipRow}>
          {LEVELS.map((l) => (
            <TouchableOpacity
              key={l}
              style={[styles.chip, level === l && styles.chipActive]}
              onPress={() => setLevel(l)}
            >
              <Text
                style={[styles.chipText, level === l && styles.chipTextActive]}
              >
                {l}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Days Per Week</Text>
        <View style={styles.chipRow}>
          {["3", "4", "5", "6"].map((d) => (
            <TouchableOpacity
              key={d}
              style={[styles.chip, days === d && styles.chipActive]}
              onPress={() => setDays(d)}
            >
              <Text
                style={[styles.chipText, days === d && styles.chipTextActive]}
              >
                {d}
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
            <Ionicons name="flash-outline" size={18} color="#fff" />
            <Text style={styles.btnText}>Generate Workout Plan</Text>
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
              color="#378ADD"
            />
            <Text style={styles.planTitle}>Your Workout Plan</Text>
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
