import * as RadioGroupPrimitive from "@rn-primitives/radio-group";
import { styles } from "./styles";
import { View } from "react-native";

export function Item({ children, ...props }: RadioGroupPrimitive.ItemProps) {
  return (
    <RadioGroupPrimitive.Item style={styles.radioItem} {...props}>
      {children}
    </RadioGroupPrimitive.Item>
  );
}

export function Indicator() {
  return (
    <RadioGroupPrimitive.Indicator style={styles.radioIndicatorContainer}>
      <View style={styles.radioIndicatorCenter} />
    </RadioGroupPrimitive.Indicator>
  );
}

export function Root({ children, ...props }: RadioGroupPrimitive.RootProps) {
  return (
    <RadioGroupPrimitive.Root {...props}>{children}</RadioGroupPrimitive.Root>
  );
}
