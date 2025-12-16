import Svg, { SvgProps, Path } from "react-native-svg";
const Tag = ({ color, ...props }: SvgProps) => {
  return (
    <Svg fill="none" {...props}>
      <Path
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="m17.524 17.524-2.722 2.723a2.567 2.567 0 0 1-3.634 0L4.13 13.209A3.852 3.852 0 0 1 3 10.487V5.568A2.568 2.568 0 0 1 5.568 3h4.919c1.021 0 2 .407 2.722 1.13l7.038 7.038a2.567 2.567 0 0 1 0 3.634l-2.723 2.722Z"
      />
      <Path
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9.126 11.694a2.568 2.568 0 1 0 0-5.137 2.568 2.568 0 0 0 0 5.137Z"
      />
    </Svg>
  );
};
export default Tag;
