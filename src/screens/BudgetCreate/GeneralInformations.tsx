import { useContext } from "react";

import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { BudgetContext } from "./ScreenDataProvider";

export function GeneralInformation() {
  const [state, dispatch] = useContext(BudgetContext);

  const handleTitleChange = (title: string) => {
    dispatch({ type: "update-budget", payload: { title } });
  };

  const handleClienteChange = (client: string) => {
    dispatch({ type: "update-budget", payload: { client } });
  };

  return (
    <Card.Root>
      <Card.Header title="Informações gerais" icon="Shop" />
      <Card.Content>
        <Input
          placeholder="Título"
          value={state.budget.title}
          onChangeText={handleTitleChange}
        />
        <Input
          placeholder="Cliente"
          value={state.budget.client}
          onChangeText={handleClienteChange}
        />
      </Card.Content>
    </Card.Root>
  );
}
