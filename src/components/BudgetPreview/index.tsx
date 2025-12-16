import { useMemo } from "react";
import { TouchableOpacity, View } from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";

import { Tag } from "@/components/Tag";
import { Text } from "../Text";

import { formatPrice } from "@/helpers/formatPrice";
import { StackRouterList } from "@/routes";

import { Budget } from "@/types/Budget";
import { Colors } from "@/styles";
import { calcValues } from "@/helpers/calcValues";

type Props = {
  budget: Budget;
};

export function BudgetPreview({ budget }: Props) {
  const navigation = useNavigation<NavigationProp<StackRouterList>>();

  const { total } = useMemo(() => calcValues(budget), [budget]);

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("budgetDetails", { budgetId: budget.id || "" })
      }
      style={{
        padding: 8,
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        borderWidth: 1,
        borderColor: Colors["gray-200"],
        borderRadius: 10,
        backgroundColor: Colors["gray-100"],
      }}
    >
      <View style={{ flex: 1, gap: 8, padding: 8, paddingRight: 0 }}>
        <Text variant="Title Md" color="gray-700" numberOfLines={2}>
          {budget.title}
        </Text>
        <Text variant="Text Sm" color="gray-600">
          {budget.client}
        </Text>
      </View>

      <View style={{ justifyContent: "space-between" }}>
        <Tag status={budget.status} />
        <View
          style={{
            flexDirection: "row",
            gap: 4,
            paddingRight: 8,
            paddingBottom: 8,
          }}
        >
          <Text variant="Text Sm" color="gray-700">
            R$
          </Text>
          <Text variant="Title Md" color="gray-700">
            {formatPrice(total)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
