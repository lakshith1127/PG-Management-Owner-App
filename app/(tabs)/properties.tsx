import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const COLORS = {
  primary: "#1A1D4D",
  accent: "#FD9222",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textSecondary: "#64748B",
};

export default function PropertiesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Properties</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {[1, 2].map((i) => (
          <View key={i} style={styles.propCard}>
            <View style={styles.imgPlaceholder}>
              <MaterialIcons
                name="apartment"
                size={40}
                color={COLORS.textSecondary}
              />
            </View>
            <View style={styles.propInfo}>
              <Text style={styles.propName}>
                {i === 1 ? "Royal Executive PG" : "Green View Hostel"}
              </Text>
              <Text style={styles.propAddress}>
                HSR Layout, Sector 7, Bengaluru
              </Text>
              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>24 Rooms</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>WiFi Included</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 20, backgroundColor: COLORS.surface },
  headerTitle: { fontSize: 24, fontWeight: "800", color: COLORS.primary },
  scrollContent: { padding: 20 },
  propCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  imgPlaceholder: {
    height: 150,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
  propInfo: { padding: 15 },
  propName: { fontSize: 18, fontWeight: "700", color: COLORS.primary },
  propAddress: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  tagRow: { flexDirection: "row", gap: 8, marginTop: 12 },
  tag: {
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  tagText: { fontSize: 11, color: COLORS.primary, fontWeight: "600" },
});
