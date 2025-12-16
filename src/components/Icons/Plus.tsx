import Svg, { SvgProps, Path } from "react-native-svg";
const Plus = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12 4.5v15M19.5 12h-15"
    />
  </Svg>
);
export default Plus;
