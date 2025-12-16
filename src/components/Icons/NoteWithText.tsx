import Svg, { SvgProps, Path } from "react-native-svg";
const NoteWithText = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M21.25 6.861v6.342a2.057 2.057 0 0 1-.606 1.459l-5.982 5.982a2.055 2.055 0 0 1-1.46.606h-6.34a4.111 4.111 0 0 1-4.112-4.111V6.86A4.111 4.111 0 0 1 6.861 2.75H17.14a4.111 4.111 0 0 1 4.111 4.111Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m14.056 21.075-.514-4.11a3.082 3.082 0 0 1 3.443-3.444l4.11.514M6.861 7.889h9.25M6.861 12h4.111M6.861 16.111h3.083"
    />
  </Svg>
);
export default NoteWithText;
