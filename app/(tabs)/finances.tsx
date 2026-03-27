import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

const COLORS = {
  primary: "#1A1D4D",
  accent: "#FD9222",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textSecondary: "#64748B",
  success: "#10B981",
  error: "#EF4444",
  border: "#E2E8F0",
};

export default function FinancesScreen() {
  const transactions = [
    {
      id: "1",
      tenant: "Rahul Sharma",
      date: "22 Mar",
      amount: "₹8,500",
      status: "Received",
      type: "Rent",
    },
    {
      id: "2",
      tenant: "Sneha Reddy",
      date: "20 Mar",
      amount: "₹450",
      status: "Pending",
      type: "Electricity",
    },
    {
      id: "3",
      tenant: "Amit Verma",
      date: "18 Mar",
      amount: "₹8,500",
      status: "Received",
      type: "Rent",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Financials</Text>
        <Pressable style={styles.downloadBtn}>
          <Ionicons name="download-outline" size={20} color={COLORS.primary} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Revenue Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Collections (March)</Text>
          <Text style={styles.totalAmount}>₹2,42,000</Text>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.smallLabel}>Collected</Text>
              <Text style={[styles.amountValue, { color: COLORS.success }]}>
                ₹2.1L
              </Text>
            </View>
            <View>
              <Text style={styles.smallLabel}>Outstanding</Text>
              <Text style={[styles.amountValue, { color: COLORS.error }]}>
                ₹32k
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        {transactions.map((item) => (
          <View key={item.id} style={styles.transactionCard}>
            <View
              style={[
                styles.iconCircle,
                {
                  backgroundColor:
                    item.status === "Received" ? "#ECFDF5" : "#FEF2F2",
                },
              ]}>
              <FontAwesome5
                name="wallet"
                size={14}
                color={
                  item.status === "Received" ? COLORS.success : COLORS.error
                }
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.tenantName}>{item.tenant}</Text>
              <Text style={styles.transType}>
                {item.type} • {item.date}
              </Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.amountText}>{item.amount}</Text>
              <Text
                style={[
                  styles.statusText,
                  {
                    color:
                      item.status === "Received" ?
                        COLORS.success
                      : COLORS.error,
                  },
                ]}>
                {item.status}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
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
  downloadBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: { padding: 20 },
  summaryCard: {
    backgroundColor: COLORS.primary,
    padding: 20,
    borderRadius: 20,
    marginBottom: 25,
  },
  summaryLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontWeight: "600",
  },
  totalAmount: { color: "#FFF", fontSize: 28, fontWeight: "800", marginTop: 5 },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 15,
  },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  smallLabel: { color: "rgba(255,255,255,0.6)", fontSize: 11 },
  amountValue: { fontSize: 16, fontWeight: "700", marginTop: 2 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 15,
  },
  transactionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  tenantName: { fontSize: 15, fontWeight: "700", color: COLORS.primary },
  transType: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  amountText: { fontSize: 15, fontWeight: "700", color: COLORS.primary },
  statusText: { fontSize: 11, fontWeight: "600", marginTop: 2 },
});
