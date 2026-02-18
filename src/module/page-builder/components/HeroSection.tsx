import { ComponentSectionsHero } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";
import { MediaRenderer } from "./shared/MediaRenderer";
import { ButtonGroup } from "./shared/ButtonGroup";

export function HeroSection(props: ComponentSectionsHero) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <HeroSplitLeft {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <HeroSplitRight {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <HeroMinimalBanner {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <HeroFullscreen {...props} colors={colors} />;
    default:
      return <HeroCentered {...props} colors={colors} />;
  }
}

type HeroProps = ComponentSectionsHero & { colors: ReturnType<typeof getColorClasses> };

// design1 — Centered Hero
function HeroCentered({ title, subTitle, description, ctas, keyVal, media, colors }: HeroProps) {
  return (
    <div className={`hero min-h-[60vh] relative ${colors.bg}`}>
      {media?.[0] && (
        <>
          <div
            className="hero-overlay absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${media[0]?.url})` }}
          />
          <div className="hero-overlay bg-black/40" />
        </>
      )}
      <div className="hero-content text-center flex-col max-w-3xl relative z-10">
        {subTitle && (
          <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${media?.[0] ? "text-white/80" : colors.subText}`}>
            {subTitle}
          </p>
        )}
        {title && (
          <h1 className={`text-4xl md:text-6xl font-bold mb-4 ${media?.[0] ? "text-white" : colors.text}`}>
            {title}
          </h1>
        )}
        {description && (
          <div className={media?.[0] ? "text-white/90 mb-6" : `${colors.subText} mb-6`}>
            <RichText content={description} />
          </div>
        )}
        <ButtonGroup ctas={ctas} colors={colors} size="btn-lg" />
        {keyVal && keyVal.length > 0 && (
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {keyVal.filter(Boolean).map((kv) => kv && (
              <div key={kv.id} className="text-center">
                <div className={`text-3xl font-bold ${media?.[0] ? "text-white" : colors.accent}`}>{kv.value}</div>
                <div className={`text-sm ${media?.[0] ? "text-white/70" : colors.subText}`}>{kv.key}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// design2 — Split Left (text left, media right)
function HeroSplitLeft({ title, subTitle, description, ctas, keyVal, media, colors }: HeroProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${colors.text}`}>{title}</h1>}
          {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
          <ButtonGroup ctas={ctas} colors={colors} />
          {keyVal && keyVal.length > 0 && (
            <div className="flex flex-wrap gap-8 mt-8">
              {keyVal.filter(Boolean).map((kv) => kv && (
                <div key={kv.id}>
                  <div className={`text-2xl font-bold ${colors.accent}`}>{kv.value}</div>
                  <div className={`text-sm ${colors.subText}`}>{kv.key}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <MediaRenderer media={media} aspectRatio="aspect-[4/3]" priority />
      </div>
    </SectionWrapper>
  );
}

// design3 — Split Right (media left, text right)
function HeroSplitRight({ title, subTitle, description, ctas, keyVal, media, colors }: HeroProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <MediaRenderer media={media} aspectRatio="aspect-[4/3]" priority />
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${colors.text}`}>{title}</h1>}
          {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
          <ButtonGroup ctas={ctas} colors={colors} />
          {keyVal && keyVal.length > 0 && (
            <div className="flex flex-wrap gap-8 mt-8">
              {keyVal.filter(Boolean).map((kv) => kv && (
                <div key={kv.id}>
                  <div className={`text-2xl font-bold ${colors.accent}`}>{kv.value}</div>
                  <div className={`text-sm ${colors.subText}`}>{kv.key}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}

// design4 — Minimal Banner
function HeroMinimalBanner({ title, subTitle, description, ctas, keyVal, colors }: HeroProps) {
  return (
    <SectionWrapper colors={colors} className="border-b border-base-300">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 py-4">
        <div>
          {subTitle && <p className={`text-xs font-semibold uppercase tracking-widest mb-1 ${colors.subText}`}>{subTitle}</p>}
          {title && <h1 className={`text-2xl md:text-3xl font-bold ${colors.text}`}>{title}</h1>}
          {description && <div className={`mt-2 text-sm ${colors.subText}`}><RichText content={description} /></div>}
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
          {keyVal && keyVal.filter(Boolean).map((kv) => kv && (
            <div key={kv.id} className="text-center">
              <div className={`text-xl font-bold ${colors.accent}`}>{kv.value}</div>
              <div className={`text-xs ${colors.subText}`}>{kv.key}</div>
            </div>
          ))}
          <ButtonGroup ctas={ctas} colors={colors} />
        </div>
      </div>
    </SectionWrapper>
  );
}

// design5 — Fullscreen with gradient overlay
function HeroFullscreen({ title, subTitle, description, ctas, keyVal, media, colors }: HeroProps) {
  return (
    <div className={`relative min-h-screen flex items-center ${colors.bg}`}>
      {media?.[0] && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${media[0]?.url})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </>
      )}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="max-w-2xl">
          {subTitle && (
            <p className={`text-sm font-semibold uppercase tracking-widest mb-4 ${media?.[0] ? "text-white/70" : colors.subText}`}>
              {subTitle}
            </p>
          )}
          {title && (
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 leading-tight ${media?.[0] ? "text-white" : colors.text}`}>
              {title}
            </h1>
          )}
          {description && (
            <div className={`mb-8 text-lg ${media?.[0] ? "text-white/80" : colors.subText}`}>
              <RichText content={description} />
            </div>
          )}
          <ButtonGroup ctas={ctas} colors={colors} size="btn-lg" />
          {keyVal && keyVal.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-10">
              {keyVal.filter(Boolean).map((kv) => kv && (
                <span key={kv.id} className="badge badge-lg badge-outline border-white/50 text-white px-4 py-3">
                  {kv.value} {kv.key}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
