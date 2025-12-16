import Svg, { SvgProps, Path } from "react-native-svg";
const EditPen = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m4.144 16.735.493-3.425a.973.973 0 0 1 .293-.587l9.665-9.664a1.032 1.032 0 0 1 .973-.281 5.114 5.114 0 0 1 2.346 1.372 5.079 5.079 0 0 1 1.384 2.346 1.068 1.068 0 0 1-.282.973l-9.664 9.664a1.173 1.173 0 0 1-.598.294l-3.437.492a1.044 1.044 0 0 1-1.173-1.184ZM12.777 4.889l4.41 4.398M3.79 21.25h16.42"
    />
  </Svg>
);
export default EditPen;
