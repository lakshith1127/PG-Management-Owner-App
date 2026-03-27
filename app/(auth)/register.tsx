import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons, MaterialIcons, FontAwesome6 } from "@expo/vector-icons";

const COLORS = {
  primary: "#1A1D4D",
  accent: "#FD9222",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textPrimary: "#1E293B",
  textSecondary: "#64748B",
  border: "#E2E8F0",
};

export default function RegisterBusinessScreen() {
  const router = useRouter();

  // Business State
  const [pgName, setPgName] = useState("");
  const [address, setAddress] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [businessType, setBusinessType] = useState("Individual"); // Individual vs Company

  const handleCompleteRegistration = () => {
    // Logic to save business details
    router.replace("/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.navHeader}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
        </Pressable>
        <Text style={styles.navTitle}>Business Setup</Text>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          <View style={styles.headerSection}>
            <Text style={styles.title}>Register your PG</Text>
            <Text style={styles.subtitle}>
              Tell us about your property to customize your dashboard.
            </Text>
          </View>

          <View style={styles.form}>
            {/* PG Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>PG / Hostel Name</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons
                  name="business"
                  size={18}
                  color={COLORS.textSecondary}
                />
                <TextInput
                  placeholder="e.g. Royal Executive PG"
                  style={styles.input}
                  placeholderTextColor={COLORS.textSecondary}
                  value={pgName}
                  onChangeText={setPgName}
                />
              </View>
            </View>

            {/* Business Type Selector */}
            <Text style={styles.label}>Registration Type</Text>
            <View style={styles.typeRow}>
              {["Individual", "Company"].map((type) => (
                <Pressable
                  key={type}
                  onPress={() => setBusinessType(type)}
                  style={[
                    styles.typeBtn,
                    businessType === type && styles.typeBtnActive,
                  ]}>
                  <Text
                    style={[
                      styles.typeBtnText,
                      businessType === type && styles.typeBtnTextActive,
                    ]}>
                    {type}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Address */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Address</Text>
              <View style={[styles.inputWrapper, styles.textArea]}>
                <Ionicons
                  name="location-outline"
                  size={18}
                  color={COLORS.textSecondary}
                  style={{ marginTop: 12 }}
                />
                <TextInput
                  placeholder="Street, Area, City, Pincode"
                  style={[styles.input, { height: 80 }]}
                  placeholderTextColor={COLORS.textSecondary}
                  multiline
                  numberOfLines={3}
                  value={address}
                  onChangeText={setAddress}
                />
              </View>
            </View>

            {/* GST (Optional) */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>GST Number (Optional)</Text>
              <View style={styles.inputWrapper}>
                <FontAwesome6
                  name="file-invoice"
                  size={16}
                  color={COLORS.textSecondary}
                />
                <TextInput
                  placeholder="22AAAAA0000A1Z5"
                  style={styles.input}
                  placeholderTextColor={COLORS.textSecondary}
                  autoCapitalize="characters"
                  value={gstNumber}
                  onChangeText={setGstNumber}
                />
              </View>
            </View>

            <Pressable
              style={styles.submitBtn}
              onPress={handleCompleteRegistration}>
              <Text style={styles.submitBtnText}>Complete Setup</Text>
            </Pressable>
          </View>

          <Text style={styles.footerNote}>
            You can add more properties later in the Property Management
            section.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  navHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  navTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primary,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  headerSection: {
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.primary,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
    gap: 12,
  },
  textArea: {
    height: 100,
    alignItems: "flex-start",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  typeRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 4,
  },
  typeBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.surface,
  },
  typeBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  typeBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  typeBtnTextActive: {
    color: COLORS.surface,
  },
  submitBtn: {
    backgroundColor: COLORS.accent,
    height: 56,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    elevation: 4,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  submitBtnText: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: "700",
  },
  footerNote: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 30,
    paddingBottom: 40,
    lineHeight: 18,
  },
});
