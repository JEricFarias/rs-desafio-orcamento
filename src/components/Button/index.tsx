import { TouchableOpacity, TouchableOpacityProps } from "react-native";

import { Text } from "../Text";

import { buttonStyles, labelStyles } from "./styles";
import { Icons, IconProps } from "../Icons";

type Props = TouchableOpacityProps & {
  label?: string;
  variant?: "primary" | "secondary" | "danger";
  icon?: IconProps["name"];
  fill?: boolean;
};

export function Button({
  label,
  variant = "primary",
  icon,
  fill = false,
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      style={[
        buttonStyles.container,
        buttonStyles[variant],
        {
          width: fill ? "100%" : "auto",
          justifyContent: "center",
          alignItems: "center",
          paddingVertical: 12,
          paddingHorizontal: 12,
        },
      ]}
      {...rest}
    >
      {icon && (
        <Icons name={icon} size={24} color={labelStyles[variant].color} />
      )}
      {label && (
        <Text
          variant="Title Sm"
          style={[
            labelStyles[variant],
            { lineHeight: 24, paddingRight: icon ? 8 : 0 },
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}
