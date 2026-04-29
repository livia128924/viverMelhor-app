import { StyleSheet } from "react-native";

export const DashboardStyles = StyleSheet.create({
  container: {
    height: 90,
    backgroundColor: "#1E3A8A",
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "normal",
    textAlign: "center",
  },
});
