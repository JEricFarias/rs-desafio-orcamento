import Svg, { SvgProps, Path } from "react-native-svg";
const Filter = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeMiterlimit={10}
      strokeWidth={1.5}
      d="M21.25 12H8.895M4.534 12H2.75M21.25 18.607h-5.748M11.141 18.607H2.75M21.25 5.393h-3.105M13.784 5.393H2.75M15.964 7.573a2.18 2.18 0 1 0 0-4.36 2.18 2.18 0 0 0 0 4.36ZM6.714 14.18a2.18 2.18 0 1 0 0-4.36 2.18 2.18 0 0 0 0 4.36ZM13.321 20.788a2.18 2.18 0 1 0 0-4.361 2.18 2.18 0 0 0 0 4.36Z"
    />
  </Svg>
);
export default Filter;
