import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createStaticNavigation,
  StaticParamList,
} from "@react-navigation/native";

import { Home } from "@/screens/Home";
import { BudgetCreate } from "@/screens/BudgetCreate";
import { BudgetDetails } from "@/screens/BudgetDetails";

export type StackRouterList = {
  home: undefined;
  budgetCreate: { budgetId?: string; willCopy?: boolean };
  budgetDetails: { budgetId: string };
};

const RootStack = createNativeStackNavigator<StackRouterList>({
  screenOptions: {
    headerShown: false,
    contentStyle: { backgroundColor: "#fff" },
  },
  screens: {
    home: Home,
    budgetCreate: BudgetCreate,
    budgetDetails: BudgetDetails,
  },
  initialRouteName: "home",
});

const Navigation = createStaticNavigation(RootStack);

export type RootStackParamsList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamsList {}
  }
}

export default function Routes() {
  return <Navigation />;
}
