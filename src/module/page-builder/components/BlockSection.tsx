import { ComponentSectionsBlock } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";
import { MediaRenderer } from "./shared/MediaRenderer";
import { ButtonGroup } from "./shared/ButtonGroup";

export function BlockSection(props: ComponentSectionsBlock) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <BlockContentRight {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <BlockStacked {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <BlockOverlapCard {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <BlockZigzag {...props} colors={colors} />;
    default:
      return <BlockContentLeft {...props} colors={colors} />;
  }
}

type BlockProps = ComponentSectionsBlock & { colors: ReturnType<typeof getColorClasses> };

// design1 — Content Left, Media Right
function BlockContentLeft({ title, subTitle, description, ctas, media, colors }: BlockProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
          {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
          <ButtonGroup ctas={ctas} colors={colors} />
        </div>
        <MediaRenderer media={media} />
      </div>
    </SectionWrapper>
  );
}

// design2 — Content Right, Media Left
function BlockContentRight({ title, subTitle, description, ctas, media, colors }: BlockProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <MediaRenderer media={media} />
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
          {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
          <ButtonGroup ctas={ctas} colors={colors} />
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Full-Width Stacked
function BlockStacked({ title, subTitle, description, ctas, media, colors }: BlockProps) {
  return (
    <SectionWrapper colors={colors} fullWidth>
      {media?.[0] && (
        <div className="w-full aspect-[21/9] relative overflow-hidden">
          <img src={media[0]?.url} alt={media[0]?.alternativeText ?? ""} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
        {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
        <ButtonGroup ctas={ctas} colors={colors} className="justify-center" />
      </div>
    </SectionWrapper>
  );
}

// design4 — Overlap Card
function BlockOverlapCard({ title, subTitle, description, ctas, media, colors }: BlockProps) {
  return (
    <SectionWrapper colors={colors} fullWidth>
      <div className="relative min-h-[500px]">
        {media?.[0] && (
          <div className="w-full h-80 md:h-full md:absolute md:inset-0 overflow-hidden">
            <img src={media[0]?.url} alt={media[0]?.alternativeText ?? ""} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 flex justify-end">
          <div className={`card shadow-2xl w-full md:max-w-lg ${colors.card}`}>
            <div className="card-body">
              {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest ${colors.accent}`}>{subTitle}</p>}
              {title && <h2 className="card-title text-2xl font-bold">{title}</h2>}
              {description && <div className="text-sm opacity-80"><RichText content={description} /></div>}
              <div className="card-actions mt-4">
                <ButtonGroup ctas={ctas} colors={colors} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design5 — Zigzag / Asymmetric
function BlockZigzag({ title, subTitle, description, ctas, media, colors }: BlockProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3">
          <MediaRenderer media={media} aspectRatio="aspect-[4/3]" />
        </div>
        <div className="lg:col-span-2">
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-3xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
          {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
          <ButtonGroup ctas={ctas} colors={colors} />
        </div>
      </div>
    </SectionWrapper>
  );
}
