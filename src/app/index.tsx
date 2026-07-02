import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../constants/colors";

export default function HomeScreen() {
  const [workouts] = useState(12);
  const [streak] = useState(5);
  const [goals] = useState(3);

  const features = [
    {
      title: "Workout Plan",
      sub: "AI generated",
      icon: "barbell-outline" as const,
      route: "/workout",
      color: "#378ADD",
      bg: "#0f1a2e",
      border: "#1e3a5e",
    },
    {
      title: "Diet Plan",
      sub: "Meal planning",
      icon: "leaf-outline" as const,
      route: "/diet",
      color: "#1D9E75",
      bg: "#0f1a1a",
      border: "#1e3e2e",
    },
    {
      title: "Progress",
      sub: "Track journey",
      icon: "trending-up-outline" as const,
      route: "/progress",
      color: "#7F77DD",
      bg: "#1a0f1a",
      border: "#3e1e3e",
    },
    {
      title: "AI Coach",
      sub: "Ask anything",
      icon: "chatbubble-ellipses-outline" as const,
      route: "/coach",
      color: "#378ADD",
      bg: "#0f1a2e",
      border: "#1e3a5e",
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Good morning </Text>
            <Text style={styles.appName}>AI Gym Assistant</Text>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={18} color="#378ADD" />
          </View>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTag}>TODAY'S PLAN</Text>
          <Text style={styles.heroTitle}>
            Ready to crush{"\n"}your workout?
          </Text>
          <TouchableOpacity
            style={styles.heroBtn}
            onPress={() => router.push("/workout")}
          >
            <Text style={styles.heroBtnText}>Start Now</Text>
            <Ionicons name="arrow-forward" size={14} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { num: workouts, label: "Workouts" },
            { num: `${streak}`, label: "Day Streak" },
            { num: goals, label: "Goals" },
          ].map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
        </View>

        {/* Feature Cards Grid */}
        <View style={styles.grid}>
          {features.map((f) => (
            <TouchableOpacity
              key={f.title}
              style={[
                styles.featureCard,
                { borderColor: f.border, backgroundColor: f.bg },
              ]}
              onPress={() => router.push(f.route as any)}
              activeOpacity={0.75}
            >
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: f.bg, borderColor: f.border },
                ]}
              >
                <Ionicons name={f.icon} size={22} color={f.color} />
              </View>
              <Text style={styles.cardTitle}>{f.title}</Text>
              <Text style={styles.cardSub}>{f.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Generate Button */}
        <TouchableOpacity
          style={styles.generateBtn}
          onPress={() => router.push("/workout")}
          activeOpacity={0.85}
        >
          <Ionicons name="flash-outline" size={18} color="#fff" />
          <View>
            <Text style={styles.generateBtnText}>Generate My Workout Plan</Text>
            <Text style={styles.generateBtnSub}>Powered by Gemini AI</Text>
          </View>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0A0A0F" },
  container: { flex: 1, backgroundColor: "#0A0A0F" },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 20,
  },
  greeting: { fontSize: 13, color: "#378ADD", marginBottom: 2 },
  appName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#0f1a2e",
    borderWidth: 1.5,
    borderColor: "#378ADD",
    justifyContent: "center",
    alignItems: "center",
  },

  heroCard: {
    marginHorizontal: 20,
    backgroundColor: "#0f1a2e",
    borderRadius: 20,
    padding: 22,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1e3a5e",
  },
  heroTag: {
    fontSize: 10,
    color: "#378ADD",
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    lineHeight: 28,
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  heroBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#378ADD",
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  heroBtnText: { fontSize: 13, fontWeight: "700", color: "#fff" },

  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#111118",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  statNum: { fontSize: 22, fontWeight: "800", color: "#378ADD" },
  statLabel: {
    fontSize: 10,
    color: "#6B6B80",
    marginTop: 3,
    fontWeight: "500",
  },

  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#fff" },

  grid: {
    paddingHorizontal: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  featureCard: {
    width: "47.5%",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 3,
  },
  cardSub: { fontSize: 11, color: "#6B6B80" },

  generateBtn: {
    marginHorizontal: 20,
    backgroundColor: "#378ADD",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  generateBtnText: { fontSize: 15, fontWeight: "800", color: "#fff" },
  generateBtnSub: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    marginTop: 2,
  },
});
