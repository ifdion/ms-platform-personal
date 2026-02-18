import { ComponentPartsButtons } from "../../../codegen/ms-cms-gql";
import { ColorClasses } from "../../types";

interface ButtonGroupProps {
  ctas?: Array<ComponentPartsButtons | null> | null;
  colors: ColorClasses;
  className?: string;
  size?: "btn-sm" | "btn-md" | "btn-lg";
}

export function ButtonGroup({
  ctas,
  colors,
  className = "",
  size = "btn-md",
}: ButtonGroupProps) {
  const buttons = ctas?.filter(Boolean) ?? [];
  if (buttons.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {buttons.map((btn, i) =>
        btn ? (
          <a
            key={btn.id ?? i}
            href={btn.href ?? "#"}
            title={btn.title ?? undefined}
            className={`btn ${size} ${i === 0 ? colors.btn : colors.btnOutline}`}
          >
            {btn.label}
          </a>
        ) : null
      )}
    </div>
  );
}
