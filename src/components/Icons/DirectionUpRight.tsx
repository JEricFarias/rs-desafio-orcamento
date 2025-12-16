import Svg, { SvgProps, Path } from "react-native-svg";
const DirectionUpRight = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m9.697 12.695-5.271-.91a2.074 2.074 0 0 1-.167-3.941l14.045-4.968a2.075 2.075 0 0 1 2.66 2.66l-4.968 14.318a2.075 2.075 0 0 1-3.981-.205l-.91-5.546a2.075 2.075 0 0 0-1.408-1.408Z"
    />
  </Svg>
);
export default DirectionUpRight;
