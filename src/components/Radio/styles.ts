import { Colors } from "@/styles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  radioItem: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderRadius: 33,
    borderColor: Colors["gray-400"],
    padding: 5,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  radioIndicatorContainer: {
    backgroundColor: Colors["purple-base"],
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  radioIndicatorCenter: {
    backgroundColor: "#fff",
    width: 8,
    height: 8,
    borderRadius: 33,
  },
});
