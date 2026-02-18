import { ComponentSectionsPropertyGallery } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

const IMAGES = Array.from({ length: 8 }, (_, i) => ({
  id: String(i + 1),
  label: ["Living Room", "Master Bedroom", "Kitchen", "Pool Area", "Garden", "Bathroom", "Dining Room", "Garage"][i],
  aspect: i % 3 === 0 ? "aspect-square" : "aspect-video",
}));

function GalleryPlaceholder({ label, aspect = "aspect-video", className = "" }: { label: string; aspect?: string; className?: string }) {
  return (
    <div className={`${aspect} bg-base-300 rounded-xl flex items-center justify-center relative overflow-hidden ${className}`}>
      <span className="text-base-content/30 text-xs">{label}</span>
    </div>
  );
}

export function PropertyGallerySection(props: ComponentSectionsPropertyGallery) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <GalleryCarousel {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <GalleryMasonry {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <GalleryHeroThumbs {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <GalleryFullscreen {...props} colors={colors} />;
    default:
      return <GalleryGrid {...props} colors={colors} />;
  }
}

type GalleryProps = ComponentSectionsPropertyGallery & { colors: ReturnType<typeof getColorClasses> };

// design1 — Grid Gallery
function GalleryGrid({ title, subTitle, description, colors }: GalleryProps) {
  return (
    <SectionWrapper colors={colors}>
      {(title || subTitle) && (
        <div className="mb-8">
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-2xl font-bold ${colors.text}`}>{title}</h2>}
          {description && <div className={`mt-2 ${colors.subText}`}><RichText content={description} /></div>}
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {IMAGES.map((img) => <GalleryPlaceholder key={img.id} label={img.label} />)}
      </div>
    </SectionWrapper>
  );
}

// design2 — Carousel
function GalleryCarousel({ title, subTitle, colors }: GalleryProps) {
  return (
    <SectionWrapper colors={colors}>
      {(title || subTitle) && (
        <div className="mb-6">
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-2xl font-bold ${colors.text}`}>{title}</h2>}
        </div>
      )}
      <div className="carousel w-full rounded-xl overflow-hidden gap-2">
        {IMAGES.map((img) => (
          <div key={img.id} className="carousel-item w-4/5 md:w-2/3">
            <GalleryPlaceholder label={img.label} className="w-full" />
          </div>
        ))}
      </div>
      <div className="flex gap-2 justify-center mt-4">
        {IMAGES.map((img) => (
          <a key={img.id} href={`#gallery-${img.id}`} className="btn btn-xs btn-circle btn-outline">{img.id}</a>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design3 — Masonry
function GalleryMasonry({ title, subTitle, colors }: GalleryProps) {
  return (
    <SectionWrapper colors={colors}>
      {(title || subTitle) && (
        <div className="mb-8">
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-2xl font-bold ${colors.text}`}>{title}</h2>}
        </div>
      )}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
        {IMAGES.map((img) => (
          <div key={img.id} className="break-inside-avoid">
            <GalleryPlaceholder label={img.label} aspect={img.aspect} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design4 — Hero + Thumbnails
function GalleryHeroThumbs({ title, subTitle, colors }: GalleryProps) {
  const [hero, ...thumbs] = IMAGES;
  return (
    <SectionWrapper colors={colors}>
      {(title || subTitle) && (
        <div className="mb-6">
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-2xl font-bold ${colors.text}`}>{title}</h2>}
        </div>
      )}
      <GalleryPlaceholder label={hero.label} aspect="aspect-video" className="mb-3" />
      <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
        {thumbs.map((img) => (
          <GalleryPlaceholder key={img.id} label="" aspect="aspect-square" />
        ))}
      </div>
    </SectionWrapper>
  );
}

// design5 — Fullscreen Slider
function GalleryFullscreen({ title, subTitle, colors }: GalleryProps) {
  return (
    <div className={`relative min-h-[70vh] ${colors.bg}`}>
      <div className="absolute inset-0 bg-base-300 flex items-center justify-center">
        <span className="text-base-content/20 text-2xl">Fullscreen Gallery</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 p-8 flex items-end justify-between">
        <div>
          {subTitle && <p className="text-sm font-semibold uppercase tracking-widest mb-1 text-white/70">{subTitle}</p>}
          {title && <h2 className="text-2xl font-bold text-white">{title}</h2>}
          <p className="text-white/60 text-sm mt-1">1 / {IMAGES.length} — {IMAGES[0].label}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-circle btn-sm btn-neutral">‹</button>
          <button className="btn btn-circle btn-sm btn-neutral">›</button>
        </div>
      </div>
    </div>
  );
}
