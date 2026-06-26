import { useRouter } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors } from "../constants/colors";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good Morning 💪</Text>
        <Text style={styles.title}>AI Gym Assistant</Text>
        <Text style={styles.subtitle}>Your personal AI fitness coach</Text>
      </View>

      {/* Feature Cards */}
      <View style={styles.cardsContainer}>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardEmoji}>🏋️</Text>
          <Text style={styles.cardTitle}>Workout Plan</Text>
          <Text style={styles.cardDesc}>
            AI generated workout based on your goals
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardEmoji}>🥗</Text>
          <Text style={styles.cardTitle}>Diet Plan</Text>
          <Text style={styles.cardDesc}>
            Custom nutrition plan for your body
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardEmoji}>📊</Text>
          <Text style={styles.cardTitle}>Progress</Text>
          <Text style={styles.cardDesc}>Track your fitness journey</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardEmoji}>🤖</Text>
          <Text style={styles.cardTitle}>AI Coach</Text>
          <Text style={styles.cardDesc}>Ask anything about fitness</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  greeting: {
    color: Colors.textSecondary,
    fontSize: 16,
  },
  title: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 4,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 14,
    marginTop: 8,
  },
  cardsContainer: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  cardEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  cardTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "bold",
  },
  cardDesc: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginTop: 4,
  },
});
