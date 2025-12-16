import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { Tag } from "../Tag";
import { Text } from "../Text";

import { Status } from "@/enum/Status";
import { Colors } from "@/styles";
import { Icons } from "../Icons";

type Props = {
  title: string;
  status?: Status;
};
export function PageHeader({ title, status }: Props) {
  const navigation = useNavigation();

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: Colors["gray-200"],
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <Icons
          name="ChevronLeft"
          size={24}
          color={Colors["gray-600"]}
          onPress={() => navigation.goBack()}
        />
        <Text variant="Title Sm" color="gray-700">
          {title}
        </Text>
      </View>
      {status && (
        <View>
          <Tag status={status} />
        </View>
      )}
    </View>
  );
}
