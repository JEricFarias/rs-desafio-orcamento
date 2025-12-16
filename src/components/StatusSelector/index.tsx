import { Status } from "@/enum/Status";
import * as RadioGroupPrimitive from "@/components/Radio";
import { View } from "react-native";
import { Tag } from "../Tag";

type Props = {
  value: Status;
  onChange: (value: Status) => void;
};

export function StatusSelector({ value, onChange }: Props) {
  const handleChange = (value: string) => {
    if (!(Object.values(Status) as string[]).includes(value)) {
      return Status.RASCUNHO;
    }
    onChange(value as Status);
  };

  return (
    <RadioGroupPrimitive.Root value={value} onValueChange={handleChange}>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: "flex-start",
          rowGap: 13,
        }}
      >
        {Object.values(Status).map((option) => (
          <View
            style={{
              width: "50%",
              flexDirection: "row",
              gap: 12,
            }}
            key={option}
          >
            <RadioGroupPrimitive.Item value={option} aria-label={value}>
              <RadioGroupPrimitive.Indicator />
            </RadioGroupPrimitive.Item>
            <Tag status={option} onClick={() => handleChange(option)} />
          </View>
        ))}
      </View>
    </RadioGroupPrimitive.Root>
  );
}
