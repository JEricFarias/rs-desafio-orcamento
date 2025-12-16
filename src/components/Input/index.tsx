import { TextInput, View } from "react-native";

import { Icons, IconProps } from "../Icons";
import { Text } from "../Text";

import { Colors, globalStyles } from "@/styles";
import { useState } from "react";

type Props = React.ComponentProps<typeof TextInput> & {
  icon?: IconProps["name"];
  prefix?: string;
  type?: "currency" | "string";
};

export function Input({
  icon,
  style,
  prefix,
  type = "string",
  ...rest
}: Props) {
  const [isFocus, setIsFocus] = useState(false);

  return (
    <View
      style={[
        {
          flex: 1,
          flexDirection: "row",
          gap: 8,
          paddingHorizontal: 16,
          paddingVertical: 14,
          backgroundColor: Colors["gray-100"],
          borderRadius: 33,
          borderColor: Colors["gray-300"],
          borderWidth: 1,
        },
        isFocus ? { borderColor: Colors["purple-base"] } : {},
      ]}
    >
      {icon && <Icons name={icon} size={20} color={Colors["gray-600"]} />}
      {prefix && (
        <Text variant="Title Md" color="gray-600">
          {prefix}
        </Text>
      )}
      <TextInput
        style={[
          globalStyles["Text Md"],
          { padding: 0, margin: 0, color: Colors["gray-500"] },
          style,
        ]}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        {...rest}
      />
    </View>
  );
}
