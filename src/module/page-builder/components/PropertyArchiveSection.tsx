import { ComponentSectionsPropertyArchive } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

const DUMMY_PROPERTIES = [
  { id: "1", title: "Modern Villa Kemang", price: "Rp 15.5 M", area: "Jakarta Selatan", beds: 4, baths: 3, size: "450 m²", type: "Villa" },
  { id: "2", title: "Luxury Apartment SCBD", price: "Rp 8.2 M", area: "Jakarta Pusat", beds: 2, baths: 2, size: "120 m²", type: "Apartment" },
  { id: "3", title: "Beachfront Villa Seminyak", price: "Rp 32 M", area: "Bali", beds: 5, baths: 4, size: "800 m²", type: "Villa" },
  { id: "4", title: "Town House Pondok Indah", price: "Rp 12 M", area: "Jakarta Selatan", beds: 3, baths: 3, size: "320 m²", type: "House" },
  { id: "5", title: "Studio Menteng", price: "Rp 2.8 M", area: "Jakarta Pusat", beds: 1, baths: 1, size: "45 m²", type: "Apartment" },
  { id: "6", title: "Commercial Space Sudirman", price: "Rp 25 M", area: "Jakarta Pusat", beds: 0, baths: 2, size: "600 m²", type: "Commercial" },
];

function PropertyCard({ prop, colors }: { prop: typeof DUMMY_PROPERTIES[0]; colors: ReturnType<typeof getColorClasses> }) {
  return (
    <div className={`card shadow-sm h-full ${colors.card}`}>
      <div className="aspect-video bg-base-300 rounded-t-xl flex items-center justify-center">
        <span className="text-base-content/20 text-sm">{prop.type}</span>
      </div>
      <div className="card-body">
        <div className="flex items-start justify-between">
          <div>
            <span className={`badge badge-sm ${colors.badge} mb-1`}>{prop.type}</span>
            <h3 className="font-bold">{prop.title}</h3>
            <p className="text-sm opacity-60">{prop.area}</p>
          </div>
          <p className={`font-bold text-sm ${colors.accent}`}>{prop.price}</p>
        </div>
        <div className="flex gap-4 text-xs opacity-60 mt-2">
          {prop.beds > 0 && <span>🛏 {prop.beds}</span>}
          <span>🚿 {prop.baths}</span>
          <span>📐 {prop.size}</span>
        </div>
      </div>
    </div>
  );
}

export function PropertyArchiveSection(props: ComponentSectionsPropertyArchive) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <PropertyList {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <PropertyMapGrid {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <PropertyMasonry {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <PropertyFeaturedCarousel {...props} colors={colors} />;
    default:
      return <PropertyGrid {...props} colors={colors} />;
  }
}

type PropArchiveProps = ComponentSectionsPropertyArchive & { colors: ReturnType<typeof getColorClasses> };

function SectionHeader({ title, subTitle, description, colors }: Pick<PropArchiveProps, "title" | "subTitle" | "description" | "colors">) {
  return (
    <div className="mb-10">
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
      {description && <div className={colors.subText}><RichText content={description} /></div>}
    </div>
  );
}

// design1 — Grid View
function PropertyGrid({ title, subTitle, description, colors }: PropArchiveProps) {
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_PROPERTIES.map((p) => <PropertyCard key={p.id} prop={p} colors={colors} />)}
      </div>
    </SectionWrapper>
  );
}

// design2 — List View
function PropertyList({ title, subTitle, description, colors }: PropArchiveProps) {
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="space-y-4">
        {DUMMY_PROPERTIES.map((p) => (
          <div key={p.id} className={`card card-side shadow-sm ${colors.card}`}>
            <div className="w-40 md:w-56 shrink-0 bg-base-300 rounded-l-xl flex items-center justify-center">
              <span className="text-base-content/20 text-xs">{p.type}</span>
            </div>
            <div className="card-body">
              <div className="flex items-start justify-between">
                <div>
                  <span className={`badge badge-sm ${colors.badge} mb-1`}>{p.type}</span>
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="text-sm opacity-60">{p.area}</p>
                </div>
                <p className={`font-bold ${colors.accent}`}>{p.price}</p>
              </div>
              <div className="flex gap-4 text-xs opacity-60 mt-1">
                {p.beds > 0 && <span>🛏 {p.beds}</span>}
                <span>🚿 {p.baths}</span>
                <span>📐 {p.size}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design3 — Map + Grid
function PropertyMapGrid({ title, subTitle, colors }: PropArchiveProps) {
  return (
    <SectionWrapper colors={colors} fullWidth>
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl font-bold mb-8 ${colors.text}`}>{title}</h2>}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        <div className="h-[500px] bg-base-300 flex items-center justify-center">
          <span className="text-base-content/30">Map Area</span>
        </div>
        <div className="h-[500px] overflow-y-auto p-4 space-y-3">
          {DUMMY_PROPERTIES.map((p) => (
            <div key={p.id} className={`flex gap-3 p-3 rounded-xl cursor-pointer hover:opacity-90 ${colors.card}`}>
              <div className="w-20 h-16 bg-base-300 rounded-lg shrink-0" />
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate">{p.title}</p>
                <p className="text-xs opacity-60">{p.area}</p>
                <p className={`text-sm font-bold ${colors.accent}`}>{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// design4 — Masonry (CSS columns)
function PropertyMasonry({ title, subTitle, description, colors }: PropArchiveProps) {
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {DUMMY_PROPERTIES.map((p, i) => (
          <div key={p.id} className={`break-inside-avoid card shadow-sm ${colors.card}`}>
            <div className={`bg-base-300 rounded-t-xl flex items-center justify-center ${i % 2 === 0 ? "aspect-video" : "aspect-square"}`}>
              <span className="text-base-content/20 text-xs">{p.type}</span>
            </div>
            <div className="card-body">
              <h3 className="font-bold text-sm">{p.title}</h3>
              <p className={`text-sm font-bold ${colors.accent}`}>{p.price}</p>
              <p className="text-xs opacity-60">{p.area}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design5 — Featured Carousel + Grid
function PropertyFeaturedCarousel({ title, subTitle, description, colors }: PropArchiveProps) {
  const [featured, ...rest] = DUMMY_PROPERTIES;
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="carousel w-full mb-8 rounded-xl overflow-hidden">
        {[featured, DUMMY_PROPERTIES[1]].map((p) => (
          <div key={p.id} className="carousel-item w-full relative">
            <div className="w-full h-64 bg-base-300 flex items-center justify-center">
              <span className="text-base-content/20">{p.title}</span>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-white font-bold text-xl">{p.title}</p>
              <p className="text-white/70">{p.price} · {p.area}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {rest.map((p) => <PropertyCard key={p.id} prop={p} colors={colors} />)}
      </div>
    </SectionWrapper>
  );
}
