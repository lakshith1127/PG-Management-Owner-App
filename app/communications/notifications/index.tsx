import React from "react";
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
  Pressable,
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

const NOTIFICATION_HISTORY = [
  {
    id: "1",
    title: "Rent Due Reminder",
    body: "Dear tenants, please clear your March rent by the 5th.",
    date: "01 Mar, 10:00 AM",
    target: "All Tenants",
  },
  {
    id: "2",
    title: "Maintenance Alert",
    body: "Water supply will be interrupted for 2 hours today.",
    date: "28 Feb, 09:15 AM",
    target: "Royal Executive PG",
  },
];

export default function NotificationsHistory() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <Pressable
          style={styles.addBtn}
          onPress={() =>
            router.push(
              "C:\Users\Lakshith M Y\OneDrive\Desktop\PG-OWNER-MANAGEMENT-APP\PgOwner\app\communications\notifications\notification.tsx",
            )
          }>
          <Ionicons name="add" size={24} color="#FFF" />
        </Pressable>
      </View>

      <FlatList
        data={NOTIFICATION_HISTORY}
        contentContainerStyle={styles.listContent}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.notifCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.notifTitle}>{item.title}</Text>
              <Text style={styles.notifDate}>{item.date}</Text>
            </View>
            <Text style={styles.notifBody} numberOfLines={2}>
              {item.body}
            </Text>
            <View style={styles.targetTag}>
              <Ionicons
                name="people-outline"
                size={12}
                color={COLORS.textSecondary}
              />
              <Text style={styles.targetText}>{item.target}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name="notifications-off-outline"
              size={48}
              color="#CBD5E1"
            />
            <Text style={styles.emptyText}>No notifications sent yet</Text>
          </View>
        }
      />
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: { marginRight: 15 },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primary,
    flex: 1,
  },
  addBtn: {
    backgroundColor: COLORS.accent,
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: { padding: 20 },
  notifCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  notifTitle: { fontSize: 16, fontWeight: "700", color: COLORS.primary },
  notifDate: { fontSize: 11, color: COLORS.textSecondary },
  notifBody: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 20 },
  targetTag: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 5,
  },
  targetText: { fontSize: 12, color: COLORS.textSecondary, fontWeight: "600" },
  emptyState: { alignItems: "center", marginTop: 100 },
  emptyText: { marginTop: 10, color: COLORS.textSecondary, fontWeight: "600" },
});
