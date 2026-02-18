import { ColorClasses } from "../../types";

interface SectionWrapperProps {
  children: React.ReactNode;
  colors: ColorClasses;
  className?: string;
  fullWidth?: boolean;
}

export function SectionWrapper({
  children,
  colors,
  className = "",
  fullWidth = false,
}: SectionWrapperProps) {
  return (
    <section className={`${colors.bg} ${colors.text} ${className}`}>
      <div className={fullWidth ? "" : "max-w-7xl mx-auto px-4 md:px-8 py-16"}>
        {children}
      </div>
    </section>
  );
}
