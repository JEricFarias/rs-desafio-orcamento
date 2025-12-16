import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";

import { StackRouterList } from "@/routes";
import { budgetsStorage } from "@/storage/budgets";

import { Text } from "@/components/Text";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Service } from "@/components/Service";
import { HighlightedIcon } from "@/components/HighlightedIcon";
import { Button } from "@/components/Button";

import { useSaveScreenshot } from "@/hooks/usePrintScreen";

import { Budget, initialBudget } from "@/types/Budget";
import { Colors } from "@/styles";
import { calcValues } from "@/helpers/calcValues";
import { formatPrice } from "@/helpers/formatPrice";

type Props = NativeStackScreenProps<StackRouterList, "budgetDetails">;
type NavigationProps = NativeStackNavigationProp<StackRouterList>;

export function BudgetDetails({ route }: Props) {
  const [budget, setBudget] = useState<Budget>(initialBudget);
  const navigation = useNavigation<NavigationProps>();
  const savePdf = useSaveScreenshot();

  const { subtotal, total, discount } = useMemo(
    () => calcValues(budget),
    [budget]
  );

  const { budgetId } = route.params;

  useEffect(() => {
    const getData = async () => {
      const storagedBudget = await budgetsStorage.getById(budgetId);
      setBudget(storagedBudget || initialBudget);
    };

    const unsubscribe = navigation.addListener("focus", getData);

    return unsubscribe;
  }, [navigation]);

  const handleDelete = useCallback(() => {
    Alert.alert(
      `Excluir ${budget.title}`,
      `Você está prestes a exluir o orçamento \nid: ${budget.id}\ntitulo: ${budget.title}`,
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Deletar",
          style: "default",
          onPress: () => {
            budgetsStorage.remove(budget);
            navigation.goBack();
          },
        },
      ]
    );
  }, [budget]);

  function handleUpdate() {
    navigation.navigate("budgetCreate", {
      budgetId: budget.id,
      willCopy: false,
    });
  }

  function handleCopy() {
    navigation.navigate("budgetCreate", {
      budgetId: budget.id,
      willCopy: true,
    });
  }

  function handleShare() {
    savePdf(budget);
  }

  return (
    <>
      <PageHeader
        title={`Orçamento #${budget.id?.split("-").at(0)}...`}
        status={budget.status}
      />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: 20,
          gap: 20,
        }}
      >
        <View
          style={{
            borderColor: Colors["gray-200"],
            backgroundColor: Colors["gray-100"],
            borderWidth: 1,
            borderRadius: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              paddingVertical: 16,
              paddingHorizontal: 16,
              gap: 12,
              borderBottomColor: Colors["gray-200"],
              borderBottomWidth: 1,
              alignItems: "flex-start",
              flex: 1,
            }}
          >
            <HighlightedIcon name="Shop" />
            <Text
              variant="Title Lg"
              color="gray-700"
              numberOfLines={2}
              textBreakStrategy="balanced"
            >
              {budget.title}
            </Text>
          </View>

          <View
            style={{
              paddingHorizontal: 20,
              paddingVertical: 16,
              gap: 9,
            }}
          >
            <View
              style={{
                gap: 4,
              }}
            >
              <Text variant="Text Xs">Cliente</Text>
              <Text variant="Text Sm" color="gray-700">
                {budget.client}
              </Text>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-evenly" }}
            >
              <View style={{ gap: 4, flex: 1 }}>
                <Text variant="Text Xs">Criado em</Text>
                <Text variant="Text Sm" color="gray-700">
                  {budget.createdAt?.toLocaleDateString("pt-BR", {
                    year: "numeric",
                    month: "2-digit",
                    day: "numeric",
                  })}
                </Text>
              </View>
              <View style={{ gap: 4, flex: 1 }}>
                <Text variant="Text Xs">Atualizado em</Text>
                <Text variant="Text Sm" color="gray-700">
                  {budget.updatedAt?.toLocaleDateString("pt-BR", {
                    year: "numeric",
                    month: "2-digit",
                    day: "numeric",
                  })}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <Card.Root>
          <Card.Header icon="NoteWithText" title="Serviços incluídos" />
          <Card.Content style={{ gap: 20 }}>
            {budget.items?.map((service) => (
              <Service.Root
                key={service.id}
                service={service}
                descriptionLines={2}
              />
            ))}
          </Card.Content>
        </Card.Root>

        <View
          style={{
            padding: 16,
            flexDirection: "row",
            gap: 16,
            borderWidth: 1,
            borderColor: Colors["gray-200"],
            borderRadius: 10,
            backgroundColor: Colors["gray-100"],
          }}
        >
          <View>
            <HighlightedIcon name="CreditCard" />
          </View>
          <View style={{ flex: 1 }}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text variant="Text Sm">Subtotal</Text>
              <Text
                variant="Text Xs"
                style={{
                  textDecorationLine: "line-through",
                }}
              >
                R$ {formatPrice(subtotal)}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingBottom: 8,
              }}
            >
              <View style={{ flexDirection: "row", gap: 8 }}>
                <Text variant="Text Sm">Desconto</Text>
                <View
                  style={{
                    flexDirection: "row",
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    backgroundColor: Colors["success-light"],
                    borderRadius: 6,
                  }}
                >
                  <Text variant="Text Xs" color="success-dark">
                    {budget.discountPct}% off
                  </Text>
                </View>
              </View>
              <Text variant="Text Xs" color="success-dark">
                - R$ {formatPrice(discount)}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingTop: 8,
                borderTopWidth: 1,
                borderTopColor: Colors["gray-200"],
              }}
            >
              <Text variant="Title Sm" color="gray-700">
                Investimento total
              </Text>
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
          </View>
        </View>
      </ScrollView>

      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: Colors["gray-200"],
          padding: 20,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Button icon="Trash2" variant="danger" onPress={handleDelete} />
          <Button icon="Copy" variant="secondary" onPress={handleCopy} />
          <Button icon="EditPen" variant="secondary" onPress={handleUpdate} />
        </View>
        <Button
          icon="DirectionUpRight"
          label="Compartilhar"
          variant="primary"
          onPress={handleShare}
        />
      </View>
    </>
  );
}
