import { useContext, useMemo } from "react";
import { View } from "react-native";

import { Discount } from "@/components/Discount";
import { Card } from "@/components/Card";
import { Text } from "@/components/Text";
import { BudgetContext } from "./ScreenDataProvider";

import { formatPrice } from "@/helpers/formatPrice";
import { calcValues } from "@/helpers/calcValues";

export function Investiment() {
  const [state, dispatch] = useContext(BudgetContext);

  const { total, subtotal, discount } = useMemo(
    () => calcValues(state.budget),
    [state.budget]
  );

  function handleChangeDiscount(discount: number) {
    dispatch({ type: "update-budget", payload: { discountPct: discount } });
  }

  return (
    <Card.Root>
      <Card.Header title="Investimento" icon="CreditCard" />
      <Card.Content>
        <View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text variant="Text Sm" color="gray-700">
              Subtotal
            </Text>
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                alignItems: "flex-end",
              }}
            >
              <Text variant="Text Xs" color="gray-600">
                {state.budget.items?.reduce(
                  (qty, item) => (qty += item.qty),
                  0
                ) || 0}{" "}
                itens
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "flex-end",
                  gap: 4,
                }}
              >
                <Text variant="Text Xs" color="gray-600">
                  R$
                </Text>
                <Text variant="Text Sm" color="gray-700">
                  {formatPrice(subtotal)}
                </Text>
              </View>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{ flexDirection: "row", gap: 8, alignItems: "center" }}
            >
              <Text variant="Text Sm" color="gray-700">
                Desconto
              </Text>

              <Discount
                value={state.budget.discountPct}
                onChange={handleChangeDiscount}
              />
            </View>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
            >
              <Text variant="Text Xs" color="danger-base">
                - R$
              </Text>
              <Text variant="Text Sm" color="danger-base">
                {formatPrice(discount)}
              </Text>
            </View>
          </View>
        </View>
      </Card.Content>
      <Card.Footer
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text variant="Title Sm" color="gray-700">
          Valor total
        </Text>
        <View style={{ justifyContent: "flex-end" }}>
          {state.budget.discountPct > 0 && (
            <Text
              variant="Text Xs"
              color="gray-600"
              style={{
                textDecorationLine: "line-through",
                textAlign: "right",
              }}
            >
              R$ {formatPrice(subtotal)}
            </Text>
          )}
          <View
            style={{ flexDirection: "row", gap: 4, alignItems: "baseline" }}
          >
            <Text variant="Text Xs" color="gray-700">
              R$
            </Text>
            <Text variant="Title Lg" color="gray-700">
              {formatPrice(total)}
            </Text>
          </View>
        </View>
      </Card.Footer>
    </Card.Root>
  );
}
