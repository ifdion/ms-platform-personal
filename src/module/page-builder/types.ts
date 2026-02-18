import {
  Enum_Componentpartsdesignoption_Color,
  Enum_Componentpartsdesignoption_Template,
} from "../codegen/ms-cms-gql";

export type ColorWay = Enum_Componentpartsdesignoption_Color;
export type DesignTemplate = Enum_Componentpartsdesignoption_Template;

export interface ColorClasses {
  bg: string;
  text: string;
  subText: string;
  btn: string;
  btnOutline: string;
  accent: string;
  card: string;
  badge: string;
  divider: string;
}

export function getColorClasses(color?: ColorWay | null): ColorClasses {
  switch (color) {
    case Enum_Componentpartsdesignoption_Color.Color2:
      return {
        bg: "bg-primary",
        text: "text-primary-content",
        subText: "text-primary-content/70",
        btn: "btn-neutral",
        btnOutline: "btn-outline btn-neutral",
        accent: "text-primary-content",
        card: "bg-primary-content text-primary",
        badge: "badge-neutral",
        divider: "divider-neutral",
      };
    case Enum_Componentpartsdesignoption_Color.Color3:
      return {
        bg: "bg-secondary",
        text: "text-secondary-content",
        subText: "text-secondary-content/70",
        btn: "btn-neutral",
        btnOutline: "btn-outline btn-neutral",
        accent: "text-secondary-content",
        card: "bg-secondary-content text-secondary",
        badge: "badge-neutral",
        divider: "divider-neutral",
      };
    default:
      return {
        bg: "bg-base-100",
        text: "text-base-content",
        subText: "text-base-content/60",
        btn: "btn-primary",
        btnOutline: "btn-outline btn-primary",
        accent: "text-primary",
        card: "bg-base-200 text-base-content",
        badge: "badge-primary",
        divider: "divider-base-content",
      };
  }
}

export { Enum_Componentpartsdesignoption_Color, Enum_Componentpartsdesignoption_Template };
