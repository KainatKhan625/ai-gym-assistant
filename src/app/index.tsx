import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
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
};

const FEATURE_CARDS = [
  {
    id: "1",
    icon: "barbell-outline" as const,
    title: "Workout Plan",
    subtitle: "AI-generated workouts",
    route: "/workout" as const,
    color: "#FF6B35",
  },
  {
    id: "2",
    icon: "nutrition-outline" as const,
    title: "Diet Plan",
    subtitle: "Custom meal planning",
    route: "/diet" as const,
    color: "#4CAF50",
  },
  {
    id: "3",
    icon: "trending-up-outline" as const,
    title: "Progress",
    subtitle: "Track your journey",
    route: "/workout" as const,
    color: "#2196F3",
  },
  {
    id: "4",
    icon: "chatbubble-ellipses-outline" as const,
    title: "AI Coach",
    subtitle: "Ask fitness questions",
    route: "/coach" as const,
    color: "#9C27B0",
  },
];

const STATS = [
  { label: "Workouts", value: "0" },
  { label: "Streak", value: "0d" },
  { label: "Goals", value: "1" },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome Back 💪</Text>
            <Text style={styles.appName}>AI Gym Assistant</Text>
          </View>
          <TouchableOpacity style={styles.profileBtn}>
            <Ionicons
              name="person-circle-outline"
              size={36}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {STATS.map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Quick Access</Text>

        {/* Feature Cards */}
        <View style={styles.cardsGrid}>
          {FEATURE_CARDS.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={styles.featureCard}
              onPress={() => router.push(card.route as any)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: card.color + "22" },
                ]}
              >
                <Ionicons name={card.icon} size={28} color={card.color} />
              </View>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => router.push("/workout" as any)}
          activeOpacity={0.85}
        >
          <Ionicons
            name="flash"
            size={20}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.ctaText}>Generate My Workout Plan</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    marginTop: 8,
  },
  greeting: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 2 },
  appName: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  profileBtn: { padding: 4 },
  statsRow: { flexDirection: "row", gap: 12, marginBottom: 28 },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2A2A4E",
  },
  statValue: { fontSize: 22, fontWeight: "800", color: COLORS.primary },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 4,
    fontWeight: "500",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 14,
  },
  cardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  featureCard: {
    width: "47%",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#2A2A4E",
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 4,
  },
  cardSubtitle: { fontSize: 11, color: COLORS.textSecondary, lineHeight: 15 },
  ctaButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  ctaText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
