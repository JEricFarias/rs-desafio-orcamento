import Svg, { SvgProps, Path } from "react-native-svg";
const ChevronLeft = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m15.583 4-6.587 6.587a2.013 2.013 0 0 0 0 2.826L15.583 20"
    />
  </Svg>
);
export default ChevronLeft;
