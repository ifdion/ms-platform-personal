type ThemeProviderProps = {
  projectTheme?: string | null;
  pageTheme?: string | null;
  children: React.ReactNode;
};

export function ThemeProvider({
  projectTheme,
  pageTheme,
  children,
}: ThemeProviderProps) {
  const effectiveTheme = pageTheme || projectTheme || null;
  const css = effectiveTheme?.trim();

  if (!css) {
    return <>{children}</>;
  }

  const themeName = "cms-custom";

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `[data-theme="${themeName}"] {\n  ${css}\n}`,
        }}
      />
      <div data-theme={themeName} className="min-h-screen">
        {children}
      </div>
    </>
  );
}
