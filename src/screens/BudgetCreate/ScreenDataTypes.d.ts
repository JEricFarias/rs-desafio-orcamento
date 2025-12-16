import { ActionDispatch, Reducer } from "react";
import { StackRouterList } from "@/routes";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Budget } from "@/types/Budget";
import { Service } from "@/types/Service";

export type Props = NativeStackScreenProps<StackRouterList, "budgetCreate">;

export type NavigationProps = NativeStackNavigationProp<StackRouterList>;

export type ContextType = {
  budget: Budget;
  showService: boolean;
  currentService: ServiceType;
};

export type ActionType =
  | { type: "set-budget"; payload: Budget }
  | { type: "update-budget"; payload: Partial<Budget> }
  | { type: "service-screen-new-service" }
  | { type: "service-screen-update-service"; payload: Service }
  | { type: "service-screen-close" }
  | { type: "service-screen-on-save"; payload: Service }
  | { type: "service-screen-on-delete"; payload };

export type ContextProviderType = [ContextType, (action: ActionType) => void];

export type ReducerType = Reducer<ContextType, ActionType>;
