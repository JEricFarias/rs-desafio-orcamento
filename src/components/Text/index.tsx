import { Colors, globalStyles } from "@/styles";
import { Text as TextBase, TextProps } from "react-native";

export type TextVariants = keyof typeof globalStyles;
export type ColorsVariant = keyof typeof Colors;

type Props = TextProps & {
  variant: TextVariants;
  color?: ColorsVariant;
};

export function Text({ variant, color = "gray-600", style, ...rest }: Props) {
  return (
    <TextBase
      style={[globalStyles[variant], color && { color: Colors[color] }, style]}
      {...rest}
    />
  );
}
