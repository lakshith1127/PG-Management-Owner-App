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

const COLORS = {
  primary: "#1A1D4D",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textSecondary: "#64748B",
  border: "#E2E8F0",
};

const TENANTS = [
  { id: "1", name: "Rahul Sharma", room: "101-A", status: "Paid" },
  { id: "2", name: "Sneha Reddy", room: "204-B", status: "Due" },
  { id: "3", name: "Amit Verma", room: "105-A", status: "Paid" },
];

export default function TenantsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tenants</Text>
        <Pressable style={styles.addBtn}>
          <Ionicons name="add" size={24} color="#FFF" />
        </Pressable>
      </View>
      <FlatList
        data={TENANTS}
        contentContainerStyle={{ padding: 20 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.tenantCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.room}>Room: {item.room}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    item.status === "Paid" ? "#ECFDF5" : "#FEF2F2",
                },
              ]}>
              <Text
                style={{
                  color: item.status === "Paid" ? "#10B981" : "#EF4444",
                  fontSize: 12,
                  fontWeight: "700",
                }}>
                {item.status}
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.surface,
  },
  headerTitle: { fontSize: 24, fontWeight: "800", color: COLORS.primary },
  addBtn: {
    backgroundColor: "#FD9222",
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  tenantCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#E0E7FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  avatarText: { color: COLORS.primary, fontWeight: "700" },
  name: { fontSize: 16, fontWeight: "700", color: COLORS.primary },
  room: { fontSize: 13, color: COLORS.textSecondary },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
});
