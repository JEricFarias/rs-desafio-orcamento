import { useContext } from "react";
import { View } from "react-native";
import { v7 as uuidv7 } from "uuid";

import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Counter } from "@/components/Counter";

import { formatPrice } from "@/helpers/formatPrice";

import { Colors } from "@/styles";
import { BudgetContext } from "../BudgetCreate/ScreenDataProvider";

export function ServiceScreen() {
  const [state, dispatch] = useContext(BudgetContext);
  const service = state.currentService;

  function handleChangePrice(text: string) {
    const digits = text.replace(/\D/g, "");
    const number = digits ? parseInt(digits, 10) / 100 : 0;
    dispatch({
      type: "service-screen-update-service",
      payload: { ...service, price: number },
    });
  }

  function handleDelete(): void {
    dispatch({ type: "service-screen-on-delete", payload: service });
  }

  function handleSave() {
    if (service.title.length < 3 || service.price == 0) return;
    if (!service.id) service.id = uuidv7();
    dispatch({ type: "service-screen-on-save", payload: service });
  }

  function handleClose() {
    dispatch({ type: "service-screen-close" });
  }

  return (
    <Modal onClose={handleClose} title="Serviço" visible={state.showService}>
      <View style={{ padding: 20, gap: 12 }}>
        <Input
          placeholder="Título do serviço"
          value={service.title}
          onChangeText={(title) =>
            dispatch({
              type: "service-screen-update-service",
              payload: { ...service, title },
            })
          }
        />
        <Input
          placeholder="Descrção do serviço..."
          multiline={true}
          value={service.description}
          onChangeText={(description) =>
            dispatch({
              type: "service-screen-update-service",
              payload: { ...service, description },
            })
          }
          style={{
            height: 120,
            textAlignVertical: "top",
          }}
        />
        <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
          <Input
            placeholder="Valor"
            prefix="R$"
            keyboardType="numeric"
            value={formatPrice(service.price)}
            onChangeText={handleChangePrice}
          />
          <Counter
            value={service.qty}
            onChange={(qty: number) =>
              dispatch({
                type: "service-screen-update-service",
                payload: { ...service, qty },
              })
            }
          />
        </View>
      </View>

      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: Colors["gray-200"],
          gap: 12,
          paddingVertical: 20,
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        {service.id && (
          <Button icon="Trash2" variant="danger" onPress={handleDelete} />
        )}
        <Button
          icon="Check"
          variant="primary"
          label="Salvar"
          onPress={handleSave}
        />
      </View>
    </Modal>
  );
}
