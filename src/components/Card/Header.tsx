import { View } from "react-native";
import { Text } from "../Text";
import { Colors } from "@/styles";
import { Icons, IconProps } from "../Icons";

type Props = {
  icon: IconProps["name"];
  title: string;
};

export function Header({ icon, title }: Props) {
  return (
    <View
      style={{
        gap: 8,
        flexDirection: "row",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors["gray-200"],
        alignContent: "center",
      }}
    >
      <Icons name={icon} size={16} color={Colors["purple-base"]} />

      <Text variant="Text Xs" color="gray-500">
        {title}
      </Text>
    </View>
  );
}
