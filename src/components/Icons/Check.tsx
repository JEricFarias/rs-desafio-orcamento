import Svg, { SvgProps, Path } from "react-native-svg";
const Check = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m4.5 11.795 4.221 4.221a1.596 1.596 0 0 0 2.272 0L19.5 7.51"
    />
  </Svg>
);
export default Check;
