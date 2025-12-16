import { View } from "react-native";
import { Colors } from "@/styles";

type Props = {
  children: React.ReactNode;
};

export function Root({ children }: Props) {
  return (
    <View
      style={{
        borderWidth: 1,
        borderRadius: 10,
        borderColor: Colors["gray-200"],
        overflow: "hidden",
      }}
    >
      {children}
    </View>
  );
}
