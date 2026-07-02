import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ProgressScreen() {
  const [workouts, setWorkouts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const logWorkout = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-PK", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    const timeStr = now.toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setWorkouts((w) => w + 1);
    setStreak((s) => s + 1);
    setLogs((l) => [`${dateStr} at ${timeStr}`, ...l]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Progress</Text>
        <Text style={styles.subtitle}>Track your consistency</Text>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons
            name="barbell-outline"
            size={20}
            color="#378ADD"
            style={{ marginBottom: 8 }}
          />
          <Text style={styles.statNum}>{workouts}</Text>
          <Text style={styles.statLabel}>Workouts</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons
            name="flame-outline"
            size={20}
            color="#FF6B35"
            style={{ marginBottom: 8 }}
          />
          <Text style={[styles.statNum, { color: "#FF6B35" }]}>{streak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons
            name="trophy-outline"
            size={20}
            color="#F5C518"
            style={{ marginBottom: 8 }}
          />
          <Text style={[styles.statNum, { color: "#F5C518" }]}>0</Text>
          <Text style={styles.statLabel}>Goals Met</Text>
        </View>
      </View>

      {/* Log Button */}
      <TouchableOpacity style={styles.logBtn} onPress={logWorkout}>
        <Ionicons name="add-circle-outline" size={20} color="#fff" />
        <Text style={styles.logBtnText}>Log Today's Workout</Text>
      </TouchableOpacity>

      {/* Activity Log */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activity Log</Text>

        {logs.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="calendar-outline" size={36} color="#3a3a50" />
            <Text style={styles.emptyText}>No workouts logged yet</Text>
            <Text style={styles.emptySub}>
              Tap the button above to log your first workout!
            </Text>
          </View>
        ) : (
          logs.map((log, i) => (
            <View key={i} style={styles.logItem}>
              <View style={styles.logIcon}>
                <Ionicons name="checkmark-outline" size={14} color="#378ADD" />
              </View>
              <View>
                <Text style={styles.logText}>Workout Completed</Text>
                <Text style={styles.logDate}>{log}</Text>
              </View>
            </View>
          ))
        )}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0A0F" },
  content: { padding: 20, paddingTop: 60 },

  header: { marginBottom: 24 },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  subtitle: { fontSize: 13, color: "#6B6B80", marginTop: 4 },

  statsRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  statCard: {
    flex: 1,
    backgroundColor: "#111118",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  statNum: { fontSize: 28, fontWeight: "800", color: "#378ADD" },
  statLabel: {
    fontSize: 10,
    color: "#6B6B80",
    marginTop: 4,
    fontWeight: "500",
  },

  logBtn: {
    backgroundColor: "#378ADD",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 28,
  },
  logBtnText: { color: "#fff", fontSize: 15, fontWeight: "800" },

  section: { gap: 10 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },

  emptyBox: {
    backgroundColor: "#111118",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  emptyText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B6B80",
    marginTop: 8,
  },
  emptySub: {
    fontSize: 12,
    color: "#3a3a50",
    textAlign: "center",
    lineHeight: 18,
  },

  logItem: {
    backgroundColor: "#111118",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  logIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#0f1a2e",
    borderWidth: 1,
    borderColor: "#1e3a5e",
    justifyContent: "center",
    alignItems: "center",
  },
  logText: { fontSize: 13, fontWeight: "600", color: "#fff" },
  logDate: { fontSize: 11, color: "#6B6B80", marginTop: 2 },
});
