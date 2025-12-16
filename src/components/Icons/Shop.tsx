import Svg, { SvgProps, Path } from "react-native-svg";
const Shop = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M21.25 9.944a3.083 3.083 0 0 1-2.056 2.899 2.847 2.847 0 0 1-1.027.185 3.084 3.084 0 0 1-2.899-2.056 2.848 2.848 0 0 1-.185-1.028c.003.351-.06.7-.185 1.028A3.083 3.083 0 0 1 12 13.028a3.083 3.083 0 0 1-2.898-2.056 2.846 2.846 0 0 1-.185-1.028c.002.351-.06.7-.185 1.028a3.083 3.083 0 0 1-2.899 2.056c-.35.002-.7-.06-1.027-.185A3.084 3.084 0 0 1 2.75 9.944l.462-1.623 1.11-3.166a2.056 2.056 0 0 1 1.943-1.377h11.47a2.056 2.056 0 0 1 1.942 1.377l1.11 3.166.463 1.623Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M19.194 12.843v5.324a2.056 2.056 0 0 1-2.055 2.055H6.86a2.055 2.055 0 0 1-2.056-2.055v-5.324M8.917 17.139h6.166"
    />
  </Svg>
);
export default Shop;
