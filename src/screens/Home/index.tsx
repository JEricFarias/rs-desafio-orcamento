import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { BudgetPreview } from "@/components/BudgetPreview";
import { Button } from "@/components/Button";
import { Filter } from "@/screens/Filter";
import { Input } from "@/components/Input";
import { Text } from "@/components/Text";

import { budgetsStorage } from "@/storage/budgets";
import { filtersStorage, defaultFilter } from "@/storage/filters";

import { Filter as FilterType } from "@/types/Filter";
import { Budget } from "@/types/Budget";

import { Order } from "@/enum/Order";
import { Status } from "@/enum/Status";
import { homeStyles } from "./styles";
import { calcValues } from "@/helpers/calcValues";

function getPrice(budget: Budget): number {
  const { total } = calcValues(budget);
  return total;
}

const sortBy = new Map<Order, (a: Budget, b: Budget) => number>();

sortBy.set(Order.MAIS_RECENTE, (a: Budget, b: Budget) => {
  return (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0);
});
sortBy.set(Order.MAIS_AINTIGO, (a: Budget, b: Budget) => {
  return (a.createdAt?.getTime() ?? 0) - (b.createdAt?.getTime() ?? 0);
});
sortBy.set(Order.MENOR_VALOR, (a: Budget, b: Budget) => {
  return getPrice(a) - getPrice(b);
});
sortBy.set(Order.MIOR_VALOR, (a: Budget, b: Budget) => {
  return getPrice(b) - getPrice(a);
});

export function Home() {
  const [filterVisible, setFilterVisible] = useState(false);
  const [filters, setFilters] = useState<FilterType>(defaultFilter);
  const [searchFor, setSearchFor] = useState("");
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const navigation = useNavigation();

  const totalRascunho = budgets.reduce((count, current) => {
    return (count += current.status === Status.RASCUNHO ? 1 : 0);
  }, 0);

  const handleToggleFilter = () => {
    setFilterVisible(!filterVisible);
  };

  const handleGoToCreateBudget = () => {
    navigation.navigate("budgetCreate");
  };

  useEffect(() => {
    filtersStorage.set(filters);
  }, [filters]);

  useEffect(() => {
    const getData = async () => {
      const storegedFilters = await filtersStorage.get();
      const storagedBudgets = await budgetsStorage.get();

      setFilters(storegedFilters);
      setBudgets(storagedBudgets);
    };

    const unsubscribe = navigation.addListener("focus", getData);

    return unsubscribe;
  }, [navigation]);

  return (
    <>
      <View style={homeStyles.header}>
        <View style={{ flex: 1 }}>
          <Text color="purple-base" variant="Title Lg">
            Orçamento
          </Text>
          <Text variant="Text Sm" color="gray-500" adjustsFontSizeToFit>
            Você tem {totalRascunho} {totalRascunho > 1 ? "items" : "item"} em
            rascunho
          </Text>
        </View>
        <Button label="Novo" icon="Plus" onPress={handleGoToCreateBudget} />
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        <View style={homeStyles.filter}>
          <Input
            icon="Search"
            placeholder="Título ou cliente"
            value={searchFor}
            onChangeText={(text) => setSearchFor(text)}
          />
          <Button
            variant={
              filters.status.length > 0 ||
              filters.sortBy != Order.MAIS_RECENTE ||
              searchFor
                ? "primary"
                : "secondary"
            }
            icon="Filter"
            onPress={handleToggleFilter}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 24,
          gap: 8,
          paddingHorizontal: 20,
        }}
      >
        {budgets
          .filter((b) =>
            filters.status.length > 0 ? filters.status.includes(b.status) : true
          )
          .filter((b) => {
            if (searchFor.length < 3) return true;

            return (
              b.title.toLowerCase().includes(searchFor.toLocaleLowerCase()) ||
              b.client.toLowerCase().includes(searchFor.toLocaleLowerCase())
            );
          })
          .sort(sortBy.get(filters.sortBy))
          .map((budget) => (
            <BudgetPreview key={budget.id} budget={budget} />
          ))}
      </ScrollView>

      {filterVisible && (
        <Filter
          filters={filters}
          onClose={handleToggleFilter}
          onChange={setFilters}
        />
      )}
    </>
  );
}
