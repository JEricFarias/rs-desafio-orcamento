import { StyleProp, Text, View, ViewStyle } from "react-native";

import { Colors } from "@/styles";

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Footer({ children, style }: Props) {
  return (
    <View
      style={[
        {
          paddingHorizontal: 20,
          paddingVertical: 16,
          backgroundColor: Colors["gray-100"],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
