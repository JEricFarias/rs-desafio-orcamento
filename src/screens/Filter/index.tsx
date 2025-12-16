import { useState } from "react";
import { View } from "react-native";

import { RadioOrder } from "@/components/OrderFilter";
import { Checkbox } from "@/components/Checkbox";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Tag } from "@/components/Tag";
import { Text } from "@/components/Text";

import { defaultFilter } from "@/storage/filters";
import { Status } from "@/enum/Status";
import { Order } from "@/enum/Order";

import { Colors } from "@/styles";
import { Filter as FilterType } from "@/types/Filter";

type FilterProps = {
  filters: FilterType;
  onClose: () => void;
  onChange: (filter: FilterType) => void;
};

export function Filter({ filters, onClose, onChange }: FilterProps) {
  const [currentFilter, setCurrentFilter] = useState<FilterType>(filters);

  function handleStatusChange(status: Status) {
    const activeStatus = new Set(currentFilter.status);
    activeStatus.has(status)
      ? activeStatus.delete(status)
      : activeStatus.add(status);

    setCurrentFilter({ ...currentFilter, status: [...activeStatus] });
  }

  function handleOrderByChange(sortBy: Order) {
    setCurrentFilter({ ...currentFilter, sortBy: sortBy });
  }

  function handleReset(): void {
    setCurrentFilter(defaultFilter);
    onChange(defaultFilter);
  }

  function handleApply(): void {
    onChange(currentFilter);
    onClose();
  }

  return (
    <Modal onClose={onClose} title="Filtrar e ordenar">
      <View style={{ padding: 20, gap: 20 }}>
        <View style={{ gap: 16 }}>
          <Text variant="Text Xs" color="gray-500">
            Status
          </Text>
          <View style={{ gap: 12 }}>
            {Object.values(Status).map((item) => (
              <View
                key={item}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <Checkbox
                  checked={currentFilter.status.includes(item)}
                  onCheckedChange={(_) => handleStatusChange(item)}
                  asChild
                />
                <Tag status={item} onClick={() => handleStatusChange(item)} />
              </View>
            ))}
          </View>
        </View>

        <View style={{ gap: 16 }}>
          <Text variant="Text Xs" color="gray-500">
            Ordenação
          </Text>
          <RadioOrder<Order>
            value={currentFilter.sortBy}
            onValueChange={handleOrderByChange}
            options={Object.values(Order).map((item) => ({
              label: item,
              value: item,
            }))}
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
          paddingVertical: 20,
          borderTopWidth: 1,
          borderColor: Colors["gray-200"],
        }}
      >
        <Button
          variant="secondary"
          label="Resetar filtros"
          onPress={handleReset}
        />
        <Button
          variant="primary"
          label="Aplicar"
          icon="Check"
          onPress={handleApply}
        />
      </View>
    </Modal>
  );
}
