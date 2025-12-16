import { StyleSheet } from "react-native";
import { Colors, globalStyles } from "@/styles";

export const buttonStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 33,
    alignSelf: "flex-start",
    alignItems: "center",
    gap: 8,
  },

  primary: {
    backgroundColor: Colors["purple-base"],
  },
  secondary: {
    backgroundColor: Colors["gray-100"],
    borderWidth: 1,
    borderColor: Colors["gray-300"],
  },
  danger: {
    backgroundColor: Colors["gray-100"],
    borderWidth: 1,
    borderColor: Colors["gray-300"],
  },
});

export const labelStyles = StyleSheet.create({
  primary: {
    color: "#fff",
  },
  secondary: {
    color: Colors["purple-base"],
  },
  danger: {
    color: Colors["danger-base"],
  },
});
