import Link from "next/link";

const SECTIONS = [
  { name: "Hero", slug: "hero", desc: "Full-width hero with media, CTAs, and key stats" },
  { name: "Block", slug: "block", desc: "Content + media split layouts and stacked bands" },
  { name: "Cards", slug: "cards", desc: "Grid, carousel, list, compact, and feature highlight" },
  { name: "FAQ", slug: "faq", desc: "Accordion, two-column, tabbed, numbered, searchable" },
  { name: "Enquiry Form", slug: "enquiry-form", desc: "Centered, split, inline, modal trigger, stepped" },
  { name: "Register Form", slug: "register-form", desc: "Centered, split with info, full-width, floating, stepper" },
  { name: "Agent Archive", slug: "agent-archive", desc: "Grid, list, featured, table, map+list" },
  { name: "Agent Archive Filter", slug: "agent-archive-filter", desc: "Horizontal bar, sidebar, pills, dropdown, collapsible" },
  { name: "Agent Profile", slug: "agent-profile", desc: "Classic, sidebar, hero banner, compact, tabbed" },
  { name: "Agent Registration", slug: "agent-registration", desc: "Split CTA, banner, card stack, timeline steps, video+form" },
  { name: "Modal", slug: "modal", desc: "Centered, bottom sheet, side panel, fullscreen, toast" },
  { name: "Modal Enquiry", slug: "modal-enquiry", desc: "Standard, split, bottom sheet, minimal, stepped" },
  { name: "Mortgage Calculator", slug: "mortgage-calculator", desc: "Side by side, stacked, card, tabbed, interactive sliders" },
  { name: "Property Archive", slug: "property-archive", desc: "Grid, list, map+grid, masonry, featured carousel" },
  { name: "Property Archive Filter", slug: "property-archive-filter", desc: "Horizontal bar, sidebar, pills, advanced dropdown, drawer" },
  { name: "Property Archive Internal Links", slug: "property-archive-internal-links", desc: "Link grid, tag cloud, categorized, scroll pills, accordion" },
  { name: "Property Detail", slug: "property-detail", desc: "Classic, sidebar, tabbed, full-width bands, compact card" },
  { name: "Property Gallery", slug: "property-gallery", desc: "Grid, carousel, masonry, hero+thumbnails, fullscreen slider" },
  { name: "Sub Units", slug: "sub-units", desc: "Card grid, table, comparison, accordion, tabs" },
  { name: "HTML Content", slug: "html-content", desc: "Raw HTML with prose typography — no design variants" },
];

export default function PageBuilderShowcase() {
  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Development Showcase</p>
          <h1 className="text-4xl font-bold text-base-content mb-4">Page Builder — Section Library</h1>
          <p className="text-base-content/60 max-w-xl">
            Visual showcase of all 20 section types. Each section renders all{" "}
            <strong>15 combinations</strong> (5 design templates × 3 color ways) with realistic dummy data.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          <div className="badge badge-primary badge-lg">20 Section Types</div>
          <div className="badge badge-secondary badge-lg">5 Design Templates Each</div>
          <div className="badge badge-accent badge-lg">3 Color Ways Each</div>
          <div className="badge badge-neutral badge-lg">285 Combinations</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SECTIONS.map(({ name, slug, desc }) => (
            <Link
              key={slug}
              href={`/components/page-builder/${slug}`}
              className="card bg-base-200 hover:bg-base-300 transition-colors border border-base-300 hover:border-primary hover:shadow-md"
            >
              <div className="card-body">
                <h2 className="card-title text-base">{name}</h2>
                <p className="text-xs text-base-content/60 leading-relaxed">{desc}</p>
                <div className="card-actions mt-3">
                  <span className="text-xs text-primary font-semibold">View showcase →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
