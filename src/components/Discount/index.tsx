import { TextInput, View } from "react-native";
import { Text } from "../Text";
import { Colors, globalStyles } from "@/styles";
import { useState } from "react";

type Props = {
  value: number;
  onChange: (discount: number) => void;
};
export function Discount({ value, onChange }: Props) {
  const [isFocus, setIsFocus] = useState(false);

  function handleChange(discount: string) {
    onChange(Number.parseInt(discount) || 0);
  }

  return (
    <View
      style={[
        {
          flexDirection: "row",
          borderWidth: 1,
          borderRadius: 33,
          borderColor: Colors["gray-300"],
          paddingHorizontal: 16,
          paddingVertical: 4,
          gap: 8,
          backgroundColor: Colors["gray-100"],
          alignItems: "center",
        },
        isFocus ? { borderColor: Colors["purple-base"] } : {},
      ]}
    >
      <TextInput
        value={value.toString()}
        onChangeText={handleChange}
        inputMode="numeric"
        style={[
          globalStyles["Text Md"],
          {
            color: Colors["gray-700"],
            lineHeight: 1,
          },
        ]}
        maxLength={2}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
      />
      <Text variant="Text Md" color="gray-600">
        %
      </Text>
    </View>
  );
}
