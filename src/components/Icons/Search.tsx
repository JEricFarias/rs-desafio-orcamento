import Svg, { SvgProps, Path } from "react-native-svg";
const Search = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.783 18.828a8.046 8.046 0 0 0 7.439-4.955 8.034 8.034 0 0 0-1.737-8.765 8.045 8.045 0 0 0-13.735 5.68c0 2.131.846 4.174 2.352 5.681a8.046 8.046 0 0 0 5.68 2.359ZM16.488 16.491l4.762 4.759"
    />
  </Svg>
);
export default Search;
