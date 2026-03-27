import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

// Design System Constants (Matching your reference)
const COLORS = {
  primary: "#1A1D4D",
  accent: "#FD9222",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textPrimary: "#1E293B",
  textSecondary: "#64748B",
  border: "#F1F5F9",
  success: "#10B981",
  warning: "#F59E0B",
};

export default function OwnerHomeScreen() {
  const [activeProperty, setActiveProperty] = useState("All Properties");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <View>
            <Text style={styles.welcomeLabel}>GOOD MORNING,</Text>
            <Text style={styles.logoText}>John Doe</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <Pressable style={styles.iconCircle}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color={COLORS.primary}
            />
            <View style={styles.badge} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Quick Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statsCard}>
            <View style={[styles.iconBox, { backgroundColor: "#EEF2FF" }]}>
              <Ionicons name="people" size={20} color="#4F46E5" />
            </View>
            <Text style={styles.statsValue}>42/50</Text>
            <Text style={styles.statsLabel}>Occupancy</Text>
          </View>

          <View style={styles.statsCard}>
            <View style={[styles.iconBox, { backgroundColor: "#ECFDF5" }]}>
              <FontAwesome5
                name="money-bill-wave"
                size={16}
                color={COLORS.success}
              />
            </View>
            <Text style={styles.statsValue}>₹2.4L</Text>
            <Text style={styles.statsLabel}>Revenue</Text>
          </View>
        </View>

        {/* Hero Action Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroTitle}>Pending Dues</Text>
            <Text style={styles.heroSub}>8 Tenants haven't paid rent yet</Text>
          </View>
          <Pressable
            style={styles.heroBtn}
            onPress={() => router.push("/finances")}>
            <Text style={styles.heroBtnText}>View List</Text>
          </Pressable>
        </View>

        {/* Property Selector (Like your City Chips) */}
        <Text style={styles.sectionTitle}>Your Properties</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.propertyScroll}
          contentContainerStyle={styles.propertyScrollContent}>
          {[
            "All Properties",
            "Royal Executive",
            "Green View PG",
            "City Stay",
          ].map((prop) => (
            <Pressable
              key={prop}
              onPress={() => setActiveProperty(prop)}
              style={[
                styles.propChip,
                activeProperty === prop && styles.propChipActive,
              ]}>
              <Text
                style={[
                  styles.propChipText,
                  activeProperty === prop && styles.propChipTextActive,
                ]}>
                {prop}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <ActionItem icon="person-add" label="Add Tenant" color="#6366F1" />
          <ActionItem icon="receipt" label="Raise Invoice" color="#F59E0B" />
          <ActionItem icon="construct" label="Maintenance" color="#EF4444" />
          <ActionItem icon="document-text" label="Reports" color="#10B981" />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// Helper Component for Actions
function ActionItem({
  icon,
  label,
  color,
}: {
  icon: any;
  label: string;
  color: string;
}) {
  return (
    <Pressable style={styles.actionItem}>
      <View style={[styles.actionIcon, { backgroundColor: color + "15" }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: COLORS.surface,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#FFF", fontWeight: "700", fontSize: 16 },
  welcomeLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: "700",
  },
  logoText: { fontSize: 18, fontWeight: "800", color: COLORS.primary },
  headerRight: { flexDirection: "row", alignItems: "center" },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
    borderWidth: 2,
    borderColor: "#FFF",
  },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },
  statsGrid: { flexDirection: "row", gap: 15, marginTop: 10 },
  statsCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  statsValue: { fontSize: 20, fontWeight: "800", color: COLORS.primary },
  statsLabel: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  heroTextContainer: { flex: 1 },
  heroTitle: { color: COLORS.surface, fontSize: 18, fontWeight: "700" },
  heroSub: { color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 4 },
  heroBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  heroBtnText: { color: COLORS.surface, fontWeight: "700", fontSize: 12 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primary,
    marginTop: 25,
    marginBottom: 15,
  },
  propertyScroll: { marginBottom: 10 },
  propertyScrollContent: { gap: 10 },
  propChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  propChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  propChipText: {
    color: COLORS.textSecondary,
    fontWeight: "600",
    fontSize: 13,
  },
  propChipTextActive: { color: COLORS.surface },
  actionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 15 },
  actionItem: {
    width: "47.5%", // Two columns
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  actionLabel: { fontSize: 13, fontWeight: "700", color: COLORS.textPrimary },
});
