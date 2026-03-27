import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const COLORS = {
  primary: "#1A1D4D",
  accent: "#FD9222",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textSecondary: "#64748B",
  error: "#EF4444",
  border: "#F1F5F9",
};

export default function ProfileScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => router.replace("/(auth)/login"),
      },
    ]);
  };

  const MenuItem = ({
    icon,
    label,
    sub,
    color = COLORS.primary,
    isLast = false,
  }: any) => (
    <Pressable style={[styles.menuItem, isLast && { borderBottomWidth: 0 }]}>
      <View style={[styles.menuIcon, { backgroundColor: color + "10" }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.menuLabel}>{label}</Text>
        {sub && <Text style={styles.menuSub}>{sub}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>JD</Text>
            <Pressable style={styles.editBadge}>
              <Ionicons name="camera" size={14} color="#FFF" />
            </Pressable>
          </View>
          <Text style={styles.userName}>John Doe</Text>
          <Text style={styles.userEmail}>john.doe@stayora.com</Text>
          <Pressable style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* Menu Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>BUSINESS MANAGEMENT</Text>
          <View style={styles.card}>
            <MenuItem
              icon="business"
              label="PG Details"
              sub="Royal Executive, Green View"
            />
            <MenuItem
              icon="people"
              label="Staff Access"
              sub="Manage manager permissions"
            />
            <MenuItem
              icon="receipt"
              label="Tax & GST"
              sub="Configure billing details"
              isLast
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SUPPORT & LEGAL</Text>
          <View style={styles.card}>
            <MenuItem icon="help-circle" label="Help Center" />
            <MenuItem icon="document-text" label="Terms of Service" />
            <MenuItem icon="shield-checkmark" label="Privacy Policy" isLast />
          </View>
        </View>

        {/* Logout Button */}
        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={styles.versionText}>Stayora v1.0.4 Beta</Text>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    alignItems: "center",
    padding: 30,
    backgroundColor: COLORS.surface,
  },
  avatarLarge: {
    width: 90,
    height: 90,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  avatarText: { color: "#FFF", fontSize: 32, fontWeight: "800" },
  editBadge: {
    position: "absolute",
    bottom: -5,
    right: -5,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.accent,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFF",
  },
  userName: { fontSize: 22, fontWeight: "800", color: COLORS.primary },
  userEmail: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  editBtn: {
    marginTop: 15,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  editBtnText: { fontSize: 13, fontWeight: "700", color: COLORS.primary },
  section: { paddingHorizontal: 20, marginTop: 25 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.textSecondary,
    marginBottom: 10,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 15,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: { fontSize: 15, fontWeight: "700", color: COLORS.primary },
  menuSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  logoutBtn: {
    marginHorizontal: 20,
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEF2F2",
    height: 56,
    borderRadius: 15,
    gap: 10,
  },
  logoutText: { color: COLORS.error, fontWeight: "700", fontSize: 16 },
  versionText: {
    textAlign: "center",
    color: "#CBD5E1",
    fontSize: 12,
    marginTop: 20,
  },
});
