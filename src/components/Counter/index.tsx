import { View } from "react-native";
import { Text } from "../Text";
import { Icons } from "../Icons";
import { Colors } from "@/styles";

type Props = {
  onChange: (value: number) => void;
  value: number;
  max?: number;
  min?: number;
};

export function Counter({ onChange, value, max = 99, min = 0 }: Props) {
  const handleEncrease = () => value < max && onChange(value + 1);
  const handleDecriese = () => value > min && onChange(value - 1);

  return (
    <View
      style={{
        flexDirection: "row",
        gap: 8,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: Colors["gray-100"],
        borderColor: Colors["gray-300"],
        borderWidth: 1,
        borderRadius: 33,
      }}
    >
      <Icons
        name="Minus"
        size={24}
        color={Colors["purple-base"]}
        onPress={handleDecriese}
      />
      <Text variant="Text Md" color="gray-700">
        {value}
      </Text>
      <Icons
        name="Plus"
        size={24}
        color={Colors["purple-base"]}
        onPress={handleEncrease}
      />
    </View>
  );
}
