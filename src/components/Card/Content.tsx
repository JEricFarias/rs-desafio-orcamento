import { StyleProp, View, ViewStyle } from "react-native";

type Props = {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

export function Content({ style, children }: Props) {
  return <View style={[{ padding: 16, gap: 12 }, style]}>{children}</View>;
}
