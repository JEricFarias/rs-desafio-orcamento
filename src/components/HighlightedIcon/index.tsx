import { Colors } from "@/styles";
import { View } from "react-native";
import { IconProps, Icons } from "../Icons";

type Props = {
  name: IconProps["name"];
};

export function HighlightedIcon({ name }: Props) {
  return (
    <View
      style={{
        backgroundColor: Colors["purple-light"],
        borderRadius: 8,
        padding: 8,
      }}
    >
      <Icons name={name} size={24} color={Colors["purple-base"]} />
    </View>
  );
}
