import { View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

import { Text } from "../Text";
import { Status } from "@/enum/Status";
import { capitalize } from "@/helpers/capitalize";
import { containerStyle, dotStyle, labelStyle } from "./styles";

export function Tag({
  status,
  onClick,
}: {
  status: Status;
  onClick?: () => void;
}) {
  return (
    <View
      style={[
        containerStyle[status],
        {
          paddingVertical: 4,
          paddingHorizontal: 8,
          borderRadius: 6,
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
        },
      ]}
      onTouchStart={(e) => onClick && onClick()}
    >
      <MaterialIcons name="circle" style={dotStyle[status]} size={10} />
      <Text variant="Title Xs" style={labelStyle[status]}>
        {capitalize(status.toString())}
      </Text>
    </View>
  );
}
