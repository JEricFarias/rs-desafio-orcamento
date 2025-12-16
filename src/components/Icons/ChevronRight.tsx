import Svg, { SvgProps, Path } from "react-native-svg";
const ChevronRight = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m8.417 20 6.587-6.587a2.013 2.013 0 0 0 0-2.826L8.417 4"
    />
  </Svg>
);
export default ChevronRight;
