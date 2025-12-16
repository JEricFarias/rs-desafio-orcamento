import { SvgProps } from "react-native-svg";

import Calendar from "./Calendar";
import Check from "./Check";
import ChevronLeft from "./ChevronLeft";
import ChevronRight from "./ChevronRight";
import Copy from "./Copy";
import CreditCard from "./CreditCard";
import DirectionUpRight from "./DirectionUpRight";
import EditPen from "./EditPen";
import Filter from "./Filter";
import Minus from "./Minus";
import Multiply from "./Multiply";
import NoteWithText from "./NoteWithText";
import Plus from "./Plus";
import Search from "./Search";
import Shop from "./Shop";
import Tag from "./Tag";
import Trash2 from "./Trash2";

export type IconProps = SvgProps & {
  name: keyof typeof SVGS;
  size: number;
};

const SVGS = {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  DirectionUpRight,
  EditPen,
  Filter,
  Minus,
  Multiply,
  NoteWithText,
  Plus,
  Search,
  Shop,
  Tag,
  Trash2,
};

export function Icons({ name, size, color, ...rest }: IconProps) {
  const Icon = SVGS[name];

  return (
    <Icon
      fontSize={size}
      width={size}
      height={size}
      color={color || "#000"}
      viewBox="0 0 24 24"
      {...rest}
    />
  );
}
