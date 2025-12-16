import Svg, { SvgProps, Path } from "react-native-svg";
const Multiply = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M19 5 5 19M19 19 5 5"
    />
  </Svg>
);
export default Multiply;
