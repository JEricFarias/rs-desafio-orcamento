import { View } from "react-native";

import { Text } from "../Text";

import { formatPrice } from "@/helpers/formatPrice";
import { Service as ServiceType } from "@/types/Service";

type Props = {
  service: ServiceType;
  children?: React.ReactNode;
  descriptionLines?: number;
};

export function Root({ service, children, descriptionLines = 1 }: Props) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        gap: 16,
      }}
    >
      <View style={{ flex: 1, flexDirection: "column" }}>
        <Text numberOfLines={1} variant="Title Sm" color="gray-700">
          {service.title}
        </Text>
        <Text
          numberOfLines={descriptionLines}
          variant="Text Xs"
          color="gray-500"
        >
          {service.description}
        </Text>
      </View>
      <View>
        <View
          style={{
            flexDirection: "row",
            gap: 4,
            justifyContent: "flex-end",
            alignItems: "baseline",
          }}
        >
          <Text variant="Text Xs" color="gray-700">
            R$
          </Text>
          <Text variant="Title Md" color="gray-700">
            {formatPrice(service.price)}
          </Text>
        </View>
        <Text variant="Text Xs" color="gray-600" style={{ textAlign: "right" }}>
          Qt: {service.qty}
        </Text>
      </View>
      {children}
    </View>
  );
}
