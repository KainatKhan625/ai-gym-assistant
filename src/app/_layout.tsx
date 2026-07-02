import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0A0A0F",
          borderTopColor: "#1e1e2e",
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: "#378ADD",
        tabBarInactiveTintColor: "#3a3a50",
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="workout"
        options={{
          title: "Workout",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="barbell-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="diet"
        options={{
          title: "Diet",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="leaf-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="coach"
        options={{
          title: "AI Coach",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trending-up-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Hide extra routes */}
      <Tabs.Screen
        name="screens/WorkoutScreen"
        options={{ tabBarButton: () => null }}
      />
      <Tabs.Screen
        name="screens/DietScreen"
        options={{ tabBarButton: () => null }}
      />
      <Tabs.Screen
        name="screens/ProfileScreen"
        options={{ tabBarButton: () => null }}
      />
      <Tabs.Screen
        name="screens/HomeScreen"
        options={{ tabBarButton: () => null }}
      />
      <Tabs.Screen
        name="screens/CoachScreen"
        options={{ tabBarButton: () => null }}
      />
      <Tabs.Screen
        name="components/DietCard"
        options={{ tabBarButton: () => null }}
      />
      <Tabs.Screen
        name="components/WorkoutCard"
        options={{ tabBarButton: () => null }}
      />
    </Tabs>
  );
}
