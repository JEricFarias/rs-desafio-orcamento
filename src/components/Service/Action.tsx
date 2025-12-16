import { Colors } from "@/styles";
import { Icons } from "../Icons";

type Props = {
  onPress: () => void;
};

export function Action({ onPress }: Props) {
  return (
    <Icons
      name="EditPen"
      color={Colors["purple-base"]}
      size={20}
      onPress={onPress}
    />
  );
}
