import { Colors } from "@/styles";
import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
  header: {
    padding: 20,
    flexDirection: "row",
    borderBottomColor: Colors["gray-200"],
    borderBottomWidth: 3,
  },
  filter: { paddingVertical: 24, flexDirection: "row", gap: 8 },
});
