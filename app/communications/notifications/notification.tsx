import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const COLORS = {
  primary: "#1A1D4D",
  accent: "#FD9222",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textSecondary: "#64748B",
  border: "#E2E8F0",
};

export default function SendNotificationScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!title || !message) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    // Logic for backend notification trigger would go here
    Alert.alert("Success", "Notification sent to all tenants", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>New Notification</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Notification Title</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Water Supply Maintenance"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Message Body</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Write your message here..."
            multiline
            numberOfLines={5}
            value={message}
            onChangeText={setMessage}
            placeholderTextColor="#94A3B8"
            textAlignVertical="top"
          />
        </View>

        <View style={styles.infoBox}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={COLORS.primary}
          />
          <Text style={styles.infoText}>
            This message will be sent to all tenants currently active in your
            properties.
          </Text>
        </View>

        <Pressable style={styles.sendBtn} onPress={handleSend}>
          <Text style={styles.sendBtnText}>Send Notification</Text>
          <Ionicons name="send" size={18} color="#FFF" />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
  },
  backBtn: { marginRight: 15 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: COLORS.primary },
  content: { padding: 20 },
  inputGroup: { marginBottom: 20 },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    color: COLORS.primary,
  },
  textArea: { height: 120 },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#E0E7FF",
    padding: 15,
    borderRadius: 12,
    gap: 10,
    marginBottom: 30,
  },
  infoText: { flex: 1, fontSize: 13, color: COLORS.primary, lineHeight: 18 },
  sendBtn: {
    backgroundColor: COLORS.accent,
    height: 56,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  sendBtnText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
});
