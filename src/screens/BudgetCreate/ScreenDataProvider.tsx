import { createContext, ReactNode, useEffect, useReducer } from "react";

import { budgetsStorage } from "@/storage/budgets";

import { initialBudget } from "@/types/Budget";
import { serviceDefault } from "@/types/Service";
import {
  ActionType,
  ContextProviderType,
  ContextType,
  Props,
} from "./ScreenDataTypes";

const init = {
  budget: initialBudget,
  showService: false,
  currentService: serviceDefault,
};

export const BudgetContext = createContext<ContextProviderType>([
  init,
  () => {},
]);

const reduce = (state: ContextType, action: ActionType): ContextType => {
  switch (action.type) {
    case "set-budget":
      return {
        ...state,
        budget: action.payload,
      };
    case "update-budget":
      return {
        ...state,
        budget: {
          ...state.budget,
          ...action.payload,
        },
      };
    case "service-screen-new-service":
      return {
        ...state,
        showService: true,
        currentService: serviceDefault,
      };
    case "service-screen-update-service":
      return {
        ...state,
        showService: true,
        currentService: action.payload,
      };
    case "service-screen-close":
      return {
        ...state,
        showService: false,
      };
    case "service-screen-on-save":
      const hasService =
        !!action.payload.id &&
        state.budget?.items?.some((s) => s.id === action.payload.id);

      if (hasService) {
        return {
          ...state,
          budget: {
            ...state.budget,
            items: state.budget?.items?.map((s) =>
              s.id === action.payload.id ? action.payload : s
            ),
          },
          showService: false,
          currentService: serviceDefault,
        };
      } else {
        return {
          ...state,
          budget: {
            ...state.budget,
            items: [...(state.budget?.items ?? []), action.payload],
          },
          showService: false,
          currentService: serviceDefault,
        };
      }

    case "service-screen-on-delete":
      return {
        ...state,
        budget: {
          ...state.budget,
          items: state.budget?.items?.filter((b) => b.id !== action.payload.id),
        },
        showService: false,
      };
    default:
      return state;
  }
};
type ScreenDataProviderProps = {
  children: ReactNode;
  route: Props;
};

export function ScreenDataProvider({
  children,
  route,
}: ScreenDataProviderProps) {
  const [state, dispatch] = useReducer(reduce, init);

  useEffect(() => {
    (async () => {
      const { willCopy, budgetId } = route.params;
      if (!budgetId) return;

      let storagedBudget = await budgetsStorage.getById(budgetId);
      if (!storagedBudget) return;

      if (willCopy)
        dispatch({
          type: "set-budget",
          payload: {
            ...storagedBudget,
            id: undefined,
            createdAt: undefined,
            updatedAt: undefined,
          },
        });
      else dispatch({ type: "set-budget", payload: storagedBudget });
    })();
  }, [route.params]);

  return (
    <BudgetContext.Provider value={[state, dispatch]}>
      {children}
    </BudgetContext.Provider>
  );
}
