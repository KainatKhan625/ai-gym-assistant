import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

type Message = { id: string; role: "user" | "ai"; text: string };

const QUICK_QUESTIONS = [
  "Best exercises for abs?",
  "How to lose weight fast?",
  "Protein intake per day?",
  "Beginner workout tips?",
];

export default function CoachScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "ai",
      text: "Hi! I am your AI Gym Coach \n\nAsk me anything about workouts, nutrition, or fitness goals. I am here to help!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList>(null);

  const sendMessage = async (text?: string) => {
    const msgText = text || input.trim();
    if (!msgText || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: msgText,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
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
                    text: `You are a professional gym coach and nutritionist. Answer this fitness question clearly and concisely: ${msgText}`,
                  },
                ],
              },
            ],
          }),
        },
      );
      const data = await response.json();
      const aiText =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, could not get a response.";
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          text: aiText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "err",
          role: "ai",
          text: "Network error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.aiAvatar}>
            <Ionicons name="fitness-outline" size={20} color="#378ADD" />
          </View>
          <View>
            <Text style={styles.headerTitle}>AI Coach</Text>
            <Text style={styles.headerSub}>Always online</Text>
          </View>
        </View>
        <View style={styles.onlineDot} />
      </View>

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubbleWrapper,
              item.role === "user" ? styles.userWrapper : styles.aiWrapper,
            ]}
          >
            {item.role === "ai" && (
              <View style={styles.aiBadge}>
                <Ionicons name="fitness-outline" size={12} color="#378ADD" />
              </View>
            )}
            <View
              style={[
                styles.bubble,
                item.role === "user" ? styles.userBubble : styles.aiBubble,
              ]}
            >
              <Text
                style={[
                  styles.bubbleText,
                  item.role === "user" && styles.userText,
                ]}
              >
                {item.text}
              </Text>
            </View>
          </View>
        )}
        ListFooterComponent={
          loading ? (
            <View style={styles.typingBox}>
              <View style={styles.aiBadge}>
                <Ionicons name="fitness-outline" size={12} color="#378ADD" />
              </View>
              <View style={styles.typingBubble}>
                <ActivityIndicator size="small" color="#378ADD" />
                <Text style={styles.typingText}>Coach is thinking...</Text>
              </View>
            </View>
          ) : null
        }
      />

      {/* Quick Questions */}
      {messages.length <= 1 && (
        <View style={styles.quickBox}>
          <Text style={styles.quickLabel}>Quick Questions</Text>
          <View style={styles.quickRow}>
            {QUICK_QUESTIONS.map((q) => (
              <TouchableOpacity
                key={q}
                style={styles.quickChip}
                onPress={() => sendMessage(q)}
              >
                <Text style={styles.quickChipText}>{q}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Input Bar */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Ask your coach..."
          placeholderTextColor="#3a3a50"
          onSubmitEditing={() => sendMessage()}
          multiline
        />
        <TouchableOpacity
          style={[
            styles.sendBtn,
            (!input.trim() || loading) && styles.sendBtnDisabled,
          ]}
          onPress={() => sendMessage()}
          disabled={!input.trim() || loading}
        >
          <Ionicons name="send" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0A0F" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingTop: 56,
    borderBottomWidth: 1,
    borderBottomColor: "#1e1e2e",
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  aiAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#0f1a2e",
    borderWidth: 1.5,
    borderColor: "#378ADD",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#fff" },
  headerSub: {
    fontSize: 11,
    color: "#1D9E75",
    marginTop: 1,
    fontWeight: "600",
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#1D9E75",
  },

  chatContent: { padding: 16, paddingBottom: 8, gap: 8 },
  bubbleWrapper: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  aiWrapper: { alignSelf: "flex-start", maxWidth: "85%" },
  userWrapper: {
    alignSelf: "flex-end",
    maxWidth: "85%",
    flexDirection: "row-reverse",
  },

  aiBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#0f1a2e",
    borderWidth: 1,
    borderColor: "#1e3a5e",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  bubble: { borderRadius: 18, padding: 12 },
  aiBubble: {
    backgroundColor: "#111118",
    borderWidth: 1,
    borderColor: "#1e1e2e",
    borderBottomLeftRadius: 4,
  },
  userBubble: { backgroundColor: "#378ADD", borderBottomRightRadius: 4 },
  bubbleText: { color: "#fff", fontSize: 14, lineHeight: 21 },
  userText: { color: "#fff" },

  typingBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 8,
    paddingLeft: 16,
  },
  typingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#111118",
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  typingText: { color: "#6B6B80", fontSize: 13 },

  quickBox: { paddingHorizontal: 16, paddingBottom: 8 },
  quickLabel: {
    fontSize: 11,
    color: "#6B6B80",
    fontWeight: "600",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  quickRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  quickChip: {
    backgroundColor: "#0f1a2e",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "#1e3a5e",
  },
  quickChipText: { color: "#378ADD", fontSize: 12, fontWeight: "600" },

  inputBar: {
    flexDirection: "row",
    padding: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: "#1e1e2e",
    backgroundColor: "#0A0A0F",
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    backgroundColor: "#111118",
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: "#fff",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#1e1e2e",
    maxHeight: 100,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#378ADD",
    justifyContent: "center",
    alignItems: "center",
  },
  sendBtnDisabled: { backgroundColor: "#1e1e2e" },
});
