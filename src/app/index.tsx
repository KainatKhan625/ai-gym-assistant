import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const features = [
  {
    icon: "🏋️",
    title: "Workout Plan",
    desc: "AI generated workout based on your goals",
    color: "#FF6B35",
  },
  {
    icon: "🥗",
    title: "Diet Plan",
    desc: "Custom nutrition plan for your body",
    color: "#4CAF50",
  },
  {
    icon: "📊",
    title: "Progress",
    desc: "Track your fitness journey",
    color: "#2196F3",
  },
  {
    icon: "🤖",
    title: "AI Coach",
    desc: "Ask anything about fitness",
    color: "#9C27B0",
  },
];

export default function Index() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0A0A0F" }}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View
        style={{
          padding: 24,
          paddingTop: 60,
          backgroundColor: "#0A0A0F",
        }}
      >
        <Text
          style={{
            color: "#FF6B35",
            fontSize: 13,
            fontWeight: "600",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Welcome Back
        </Text>
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 32,
            fontWeight: "800",
            marginTop: 6,
            lineHeight: 38,
          }}
        >
          AI Gym{"\n"}Assistant
        </Text>
        <Text style={{ color: "#6B6B80", fontSize: 14, marginTop: 8 }}>
          Your personal AI-powered fitness coach
        </Text>

        {/* Stats Row */}
        <View style={{ flexDirection: "row", gap: 12, marginTop: 24 }}>
          {[
            { label: "Workouts", value: "0" },
            { label: "Streak", value: "0d" },
            { label: "Goals", value: "0" },
          ].map((stat, i) => (
            <View
              key={i}
              style={{
                flex: 1,
                backgroundColor: "#1A1A2E",
                borderRadius: 12,
                padding: 14,
                alignItems: "center",
              }}
            >
              <Text
                style={{ color: "#FF6B35", fontSize: 22, fontWeight: "700" }}
              >
                {stat.value}
              </Text>
              <Text style={{ color: "#6B6B80", fontSize: 11, marginTop: 2 }}>
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Features */}
      <View style={{ padding: 24, gap: 12 }}>
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 4,
          }}
        >
          What would you like to do?
        </Text>

        {features.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={{
              backgroundColor: "#1A1A2E",
              borderRadius: 16,
              padding: 20,
              flexDirection: "row",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#2A2A3E",
              marginBottom: 8,
            }}
          >
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                backgroundColor: item.color + "20",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 16,
              }}
            >
              <Text style={{ fontSize: 24 }}>{item.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}
              >
                {item.title}
              </Text>
              <Text style={{ color: "#6B6B80", fontSize: 13, marginTop: 2 }}>
                {item.desc}
              </Text>
            </View>
            <Text style={{ color: "#FF6B35", fontSize: 20 }}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CTA */}
      <View style={{ padding: 24, paddingTop: 0 }}>
        <TouchableOpacity
          style={{
            backgroundColor: "#FF6B35",
            borderRadius: 16,
            padding: 18,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "700" }}>
            Generate My Workout Plan 🚀
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
