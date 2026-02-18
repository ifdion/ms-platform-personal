"use client";
import Link from "next/link";
import {
  Enum_Componentpartsdesignoption_Color,
  Enum_Componentpartsdesignoption_Template,
} from "@/module/page-builder/types";

const DESIGNS = [
  Enum_Componentpartsdesignoption_Template.Design1,
  Enum_Componentpartsdesignoption_Template.Design2,
  Enum_Componentpartsdesignoption_Template.Design3,
  Enum_Componentpartsdesignoption_Template.Design4,
  Enum_Componentpartsdesignoption_Template.Design5,
] as const;

const COLORS = [
  {
    key: Enum_Componentpartsdesignoption_Color.Color1,
    label: "color1 — Light (bg-base-100)",
  },
  {
    key: Enum_Componentpartsdesignoption_Color.Color2,
    label: "color2 — Primary (bg-primary)",
  },
  {
    key: Enum_Componentpartsdesignoption_Color.Color3,
    label: "color3 — Secondary (bg-secondary)",
  },
] as const;

interface ShowcaseLayoutProps {
  title: string;
  description?: string;
  render: (
    template: Enum_Componentpartsdesignoption_Template,
    color: Enum_Componentpartsdesignoption_Color,
  ) => React.ReactNode;
  /** Set to false for sections with no design (e.g. HtmlContent) */
  hasDesign?: boolean;
}

export function ShowcaseLayout({
  title,
  description,
  render,
  hasDesign = true,
}: ShowcaseLayoutProps) {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Header */}
      <div className="bg-base-200 border-b border-base-300 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link
            href="/components/page-builder"
            className="btn btn-ghost btn-sm"
          >
            ← Back
          </Link>
          <div>
            <h1 className="font-bold text-base">{title}</h1>
            {description && (
              <p className="text-xs text-base-content/60">{description}</p>
            )}
          </div>
          {hasDesign && (
            <div className="ml-auto flex gap-2 flex-wrap justify-end">
              <span className="badge badge-primary">5 designs</span>
              <span className="badge badge-secondary">3 colors</span>
              <span className="badge badge-neutral">15 combos</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      {hasDesign ? (
        <div>
          {DESIGNS.map((template) => (
            <div key={template}>
              {/* Design header */}
              <div className="bg-neutral text-neutral-content px-4 py-3 flex items-center gap-3 sticky top-[52px] z-40">
                <span className="font-mono font-bold text-sm">{template}</span>
                <span className="opacity-50 text-sm">— 3 color ways below</span>
              </div>

              {COLORS.map(({ key, label }) => (
                <div key={key}>
                  {/* Color label */}
                  <div className="bg-base-300 px-4 py-1 flex items-center gap-2">
                    <span className="font-mono text-xs text-base-content/70">
                      {label}
                    </span>
                  </div>
                  {/* Rendered section */}
                  {render(template, key)}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div>
          {render(
            Enum_Componentpartsdesignoption_Template.Design1,
            Enum_Componentpartsdesignoption_Color.Color1,
          )}
        </div>
      )}
    </div>
  );
}
