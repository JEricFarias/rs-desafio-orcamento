import { useContext } from "react";

import { Card } from "@/components/Card";
import { StatusSelector } from "@/components/StatusSelector";
import { BudgetContext } from "./ScreenDataProvider";

import { Status as StatusType } from "@/enum/Status";

export function Status() {
  const [state, dispatch] = useContext(BudgetContext);

  function handleStatusChange(value: StatusType): void {
    dispatch({ type: "update-budget", payload: { status: value } });
  }

  return (
    <Card.Root>
      <Card.Header title="Status" icon="Tag" />
      <Card.Content>
        <StatusSelector
          value={state.budget.status}
          onChange={handleStatusChange}
        />
      </Card.Content>
    </Card.Root>
  );
}
