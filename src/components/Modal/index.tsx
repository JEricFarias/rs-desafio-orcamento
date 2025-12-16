import { View, Modal as ModalPrimitive, ModalProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "../Text";

import { Colors } from "@/styles";
import { Icons } from "../Icons";

type Props = {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
} & ModalProps;
export function Modal({ children, onClose, title, visible = true }: Props) {
  const safeArea = useSafeAreaInsets();

  return (
    <ModalPrimitive
      backdropColor="rgba(0, 0, 0, .1)"
      animationType="slide"
      visible={visible}
    >
      <View
        style={{
          position: "absolute",
          bottom: 0,
          paddingBottom: safeArea.bottom,
          width: "100%",
          backgroundColor: "#fff",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingVertical: 22,
            paddingHorizontal: 20,
            borderBottomColor: Colors["gray-200"],
            borderBottomWidth: 1,
          }}
        >
          <Text variant="Title Sm" color="gray-700">
            {title}
          </Text>
          <Icons
            name="Multiply"
            size={24}
            color={Colors["gray-600"]}
            onPress={onClose}
          />
        </View>
        {children}
      </View>
    </ModalPrimitive>
  );
}
