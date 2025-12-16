import Svg, { SvgProps, Path } from "react-native-svg";
const Calendar = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M17 4.625H7a4 4 0 0 0-4 4v8.75a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-8.75a4 4 0 0 0-4-4ZM3 10.625h18M17 2.625v4M7 2.625v4"
    />
  </Svg>
);
export default Calendar;
