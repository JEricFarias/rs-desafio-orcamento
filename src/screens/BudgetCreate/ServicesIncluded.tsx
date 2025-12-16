import { useContext } from "react";

import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Service } from "@/components/Service";

import { BudgetContext } from "./ScreenDataProvider";

import { Service as ServiceType } from "@/types/Service";

export function ServicesIncluded() {
  const [state, dispatch] = useContext(BudgetContext);

  function handleOpenAddService() {
    dispatch({ type: "service-screen-new-service" });
  }

  function handleOpenUpdateService(service: ServiceType) {
    dispatch({ type: "service-screen-update-service", payload: service });
  }

  return (
    <Card.Root>
      <Card.Header title="Serviços inclusos" icon="NoteWithText" />

      <Card.Content style={{ gap: 20 }}>
        {state.budget.items?.map((service) => (
          <Service.Root key={service.id} service={service}>
            <Service.Action onPress={() => handleOpenUpdateService(service)} />
          </Service.Root>
        ))}
        <Button
          fill
          variant="secondary"
          icon="Plus"
          label="Adicionar serviço"
          onPress={handleOpenAddService}
        />
      </Card.Content>
    </Card.Root>
  );
}
