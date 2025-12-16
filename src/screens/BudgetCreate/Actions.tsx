import { useContext } from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { budgetsStorage } from "@/storage/budgets";

import { Button } from "@/components/Button";
import { BudgetContext } from "./ScreenDataProvider";

import { NavigationProps } from "./ScreenDataTypes";
import { Colors } from "@/styles";

export function Actions() {
  const [state] = useContext(BudgetContext);
  const navigation = useNavigation<NavigationProps>();

  function handleSave() {
    if (state.budget.title.length < 3 || state.budget.items?.length === 0)
      return;

    if (state.budget?.id && state.budget.id.length > 3)
      budgetsStorage.update(state.budget).then(() => navigation.goBack());
    else budgetsStorage.add(state.budget).then(() => navigation.popToTop());
  }

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 20,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: Colors["gray-200"],
      }}
    >
      <Button
        label="Cancelar"
        variant="secondary"
        onPress={() => navigation.goBack()}
      />
      <Button
        label="Salvar"
        icon="Check"
        variant="primary"
        onPress={handleSave}
      />
    </View>
  );
}
