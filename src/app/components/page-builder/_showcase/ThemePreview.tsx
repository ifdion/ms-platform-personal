"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "pb-showcase-custom-theme";
const THEME_NAME = "showcase-custom";

const PLACEHOLDER = `--color-primary: oklch(63.74% 0.2376 29.23);
--color-secondary: oklch(71.3% 0.194 349.76);
--color-accent: oklch(73.37% 0.1732 73.05);
--color-neutral: oklch(27% 0.006 286);
--color-base-100: oklch(100% 0 0);
--color-base-200: oklch(96% 0 0);
--color-base-300: oklch(92% 0 0);
--color-base-content: oklch(21% 0.006 285.88);`;

export function ThemePreview({ children }: { children: React.ReactNode }) {
  const [css, setCss] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setCss(saved);
      setDraft(saved);
    }
  }, []);

  const handleOpen = useCallback(() => {
    setDraft(css ?? "");
    setOpen(true);
  }, [css]);

  const handleSave = useCallback(() => {
    const trimmed = draft.trim();
    if (trimmed) {
      localStorage.setItem(STORAGE_KEY, trimmed);
      setCss(trimmed);
    }
    setOpen(false);
  }, [draft]);

  const handleDelete = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setCss(null);
    setDraft("");
    setOpen(false);
  }, []);

  const hasTheme = !!css;

  return (
    <>
      {/* Injected custom theme styles */}
      {css && (
        <style
          dangerouslySetInnerHTML={{
            __html: `[data-theme="${THEME_NAME}"] {\n  ${css}\n}`,
          }}
        />
      )}

      {/* Floating theme button */}
      <div className="fixed bottom-4 right-4 z-[100]">
        <button
          type="button"
          className={`btn btn-sm shadow-lg ${hasTheme ? "btn-primary" : "btn-neutral"}`}
          onClick={handleOpen}
        >
          {hasTheme ? "Theme Active" : "Custom Theme"}
        </button>
      </div>

      {/* Modal */}
      <dialog className={`modal ${open ? "modal-open" : ""}`}>
        <div className="modal-box max-w-lg">
          <h3 className="font-bold text-lg mb-1">Custom Theme Preview</h3>
          <p className="text-sm text-base-content/60 mb-4">
            Paste DaisyUI CSS variables to preview across all sections.
          </p>
          <textarea
            className="textarea textarea-bordered w-full font-mono text-xs leading-relaxed"
            rows={12}
            placeholder={PLACEHOLDER}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="modal-action">
            {hasTheme && (
              <button
                type="button"
                className="btn btn-error btn-sm"
                onClick={handleDelete}
              >
                Delete
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleSave}
              disabled={!draft.trim()}
            >
              Save
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="button" onClick={() => setOpen(false)}>
            close
          </button>
        </form>
      </dialog>

      {/* Content wrapper with optional theme */}
      <div data-theme={hasTheme ? THEME_NAME : undefined}>
        {children}
      </div>
    </>
  );
}
