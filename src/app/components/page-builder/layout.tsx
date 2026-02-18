import { ThemePreview } from "./_showcase/ThemePreview";

export default function PageBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemePreview>{children}</ThemePreview>;
}
