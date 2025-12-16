import Svg, { SvgProps, Path } from "react-native-svg";
const CreditCard = ({ color, ...props }: SvgProps) => (
  <Svg fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M17.139 3.778H6.86a4.111 4.111 0 0 0-4.111 4.11v8.223c0 2.27 1.84 4.111 4.111 4.111H17.14c2.27 0 4.111-1.84 4.111-4.11V7.888c0-2.27-1.84-4.111-4.111-4.111ZM21.25 8.917H2.75M6.218 16.111h5.139"
    />
  </Svg>
);
export default CreditCard;
