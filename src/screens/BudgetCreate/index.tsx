import { ScrollView } from "react-native";

import { PageHeader } from "@/components/PageHeader";
import { ServiceScreen } from "@/screens/Service";

import { Status as StatusComponent } from "./Status";

import { GeneralInformation } from "./GeneralInformations";
import { ScreenDataProvider } from "./ScreenDataProvider";
import { ServicesIncluded } from "./ServicesIncluded";
import { Investiment } from "./Investiment";
import { Actions } from "./Actions";
import { Props } from "./ScreenDataTypes";

export function BudgetCreate({ route }: Props) {
  return (
    <ScreenDataProvider route={route}>
      <ServiceScreen />

      <PageHeader title="Orçamento" />

      <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
        <GeneralInformation />
        <StatusComponent />
        <ServicesIncluded />
        <Investiment />
      </ScrollView>

      <Actions />
    </ScreenDataProvider>
  );
}
