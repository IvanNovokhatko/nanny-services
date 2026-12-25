import type { SVGProps } from "react";
import spriteHref from "~/assets/icons.svg?no-inline";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: "icon-user" | "icon-check" | "icon-arrow" | "icon-heart" | "icon-heart-filled" | "icon-location" | "icon-star";
}

export function Icon({ name, ...props }: IconProps) {
  return (
    <svg {...props}>
      <use href={`${spriteHref}#${name}`} />
    </svg>
  );
}