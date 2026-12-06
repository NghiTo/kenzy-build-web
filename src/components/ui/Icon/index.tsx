import { ICON_PATHS, type IconName } from "./paths";
import { Path, Svg, type IconSize } from "./styles";

type IconProps = {
  name: IconName;
  size?: IconSize;
};

// Decorative icon. Give the surrounding control an accessible label.
export default function Icon({ name, size = "md" }: IconProps) {
  return (
    <Svg $size={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-icon={name}>
      <Path d={ICON_PATHS[name]} />
    </Svg>
  );
}

export type { IconName, IconSize };
