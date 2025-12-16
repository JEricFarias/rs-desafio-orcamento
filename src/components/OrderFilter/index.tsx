import * as React from "react";
import { View } from "react-native";

import * as RadioGroupPrimitive from "@/components/Radio";
import { Text } from "../Text";
import { capitalize } from "@/helpers/capitalize";

type Options<T extends string> = {
  label: string;
  value: T;
};

type RadioProps<T extends string> = {
  value?: T;
  onValueChange: (val: T) => void;
  options: Options<T>[];
};

export function RadioOrder<T extends string>({
  value,
  onValueChange,
  options,
}: RadioProps<T>) {
  return (
    <RadioGroupPrimitive.Root
      value={value as unknown as string}
      onValueChange={(val: string) => onValueChange(val as unknown as T)}
    >
      <View style={{ gap: 12 }}>
        {options.map((option) => (
          <View
            key={option.label}
            style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
          >
            <RadioGroupPrimitive.Item
              value={option.value as unknown as string}
              aria-labelledby={option.label}
            >
              <RadioGroupPrimitive.Indicator />
            </RadioGroupPrimitive.Item>
            <Text nativeID={option.label} variant="Text Md" color="gray-600">
              {capitalize(option.label)}
            </Text>
          </View>
        ))}
      </View>
    </RadioGroupPrimitive.Root>
  );
}
