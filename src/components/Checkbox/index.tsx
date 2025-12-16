import * as CheckboxPrimitive from "@rn-primitives/checkbox";
import { RootProps } from "@rn-primitives/checkbox";
import { View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "@/styles";

type CheckboxProps = RootProps;

export function Checkbox({ checked, onCheckedChange }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      style={{
        height: 20,
        width: 20,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: Colors["gray-400"],
        justifyContent: "center",
        alignItems: "center",
        padding: 0,
        overflow: "hidden",
      }}
      checked={checked}
      onCheckedChange={onCheckedChange}
    >
      <CheckboxPrimitive.Indicator>
        <View
          style={{
            height: 20,
            width: 20,
            backgroundColor: Colors["purple-base"],
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MaterialIcons name="check" size={16} color={"#fff"} />
        </View>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
