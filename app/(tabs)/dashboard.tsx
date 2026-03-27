import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const COLORS = {
  primary: "#1A1D4D",
  accent: "#FD9222",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textSecondary: "#64748B",
  success: "#10B981",
};

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.mainCard}>
          <Text style={styles.cardLabel}>Total Revenue (MTD)</Text>
          <Text style={styles.revenueText}>₹4,82,000</Text>
          <Text style={styles.growthText}>+12.5% from last month</Text>
        </View>

        <Text style={styles.sectionTitle}>Performance</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <MaterialCommunityIcons
              name="account-group"
              size={24}
              color={COLORS.primary}
            />
            <Text style={styles.statValue}>124</Text>
            <Text style={styles.statLabel}>Total Tenants</Text>
          </View>
          <View style={styles.statBox}>
            <MaterialCommunityIcons
              name="bed-empty"
              size={24}
              color={COLORS.accent}
            />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Vacant Beds</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Active Issues</Text>
        <View style={styles.issueCard}>
          <Ionicons name="alert-circle" size={20} color="#EF4444" />
          <Text style={styles.issueText}>4 Maintenance requests pending</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 20, backgroundColor: COLORS.surface },
  headerTitle: { fontSize: 24, fontWeight: "800", color: COLORS.primary },
  scrollContent: { padding: 20 },
  mainCard: {
    backgroundColor: COLORS.primary,
    padding: 25,
    borderRadius: 20,
    marginBottom: 25,
  },
  cardLabel: { color: "rgba(255,255,255,0.7)", fontSize: 14 },
  revenueText: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "800",
    marginVertical: 8,
  },
  growthText: { color: COLORS.success, fontSize: 12, fontWeight: "600" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 15,
  },
  statsRow: { flexDirection: "row", gap: 15, marginBottom: 25 },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primary,
    marginTop: 8,
  },
  statLabel: { fontSize: 12, color: COLORS.textSecondary },
  issueCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  issueText: { color: "#B91C1C", fontWeight: "600", fontSize: 14 },
});
