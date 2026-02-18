import { ComponentSectionsCards, ComponentPartsCards } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";
import { ButtonGroup } from "./shared/ButtonGroup";

export function CardsSection(props: ComponentSectionsCards) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <CardsCarousel {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <CardsList {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <CardsCompact {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <CardsFeature {...props} colors={colors} />;
    default:
      return <CardsGrid {...props} colors={colors} />;
  }
}

type CardsProps = ComponentSectionsCards & { colors: ReturnType<typeof getColorClasses> };

function SectionHeader({ title, subTitle, description, colors }: Pick<CardsProps, "title" | "subTitle" | "description" | "colors">) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
      {description && <div className={colors.subText}><RichText content={description} /></div>}
    </div>
  );
}

// design1 — Grid Cards
function CardsGrid({ title, subTitle, description, cards, ctas, colors }: CardsProps) {
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards?.filter(Boolean).map((card) => card && (
          <CardItem key={card.id} card={card} colors={colors} />
        ))}
      </div>
      {ctas && <div className="text-center mt-10"><ButtonGroup ctas={ctas} colors={colors} className="justify-center" /></div>}
    </SectionWrapper>
  );
}

// design2 — Horizontal Scroll Carousel
function CardsCarousel({ title, subTitle, description, cards, ctas, colors }: CardsProps) {
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="carousel carousel-center w-full gap-4 pb-4">
        {cards?.filter(Boolean).map((card) => card && (
          <div key={card.id} className="carousel-item w-72 md:w-80">
            <CardItem card={card} colors={colors} />
          </div>
        ))}
      </div>
      {ctas && <div className="text-center mt-6"><ButtonGroup ctas={ctas} colors={colors} className="justify-center" /></div>}
    </SectionWrapper>
  );
}

// design3 — List Style (card-side)
function CardsList({ title, subTitle, description, cards, ctas, colors }: CardsProps) {
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="space-y-4">
        {cards?.filter(Boolean).map((card) => card && (
          <div key={card.id} className={`card card-side shadow-sm ${colors.card}`}>
            {card.media?.[0] && (
              <figure className="w-32 md:w-48 shrink-0">
                <img src={card.media[0]?.url} alt={card.media[0]?.alternativeText ?? ""} className="w-full h-full object-cover" />
              </figure>
            )}
            <div className="card-body">
              {card.title && <h3 className="card-title text-lg">{card.title}</h3>}
              {card.subTitle && <p className="text-sm opacity-70">{card.subTitle}</p>}
              {card.description && <p className="text-sm opacity-60">{card.description}</p>}
              {card.ctas && (
                <div className="card-actions">
                  <ButtonGroup ctas={card.ctas} colors={colors} size="btn-sm" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {ctas && <div className="mt-8"><ButtonGroup ctas={ctas} colors={colors} /></div>}
    </SectionWrapper>
  );
}

// design4 — Compact Grid (4-col)
function CardsCompact({ title, subTitle, description, cards, ctas, colors }: CardsProps) {
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {cards?.filter(Boolean).map((card) => card && (
          <div key={card.id} className={`card card-compact shadow-sm ${colors.card}`}>
            {card.media?.[0] && (
              <figure className="aspect-square">
                <img src={card.media[0]?.url} alt={card.media[0]?.alternativeText ?? ""} className="w-full h-full object-cover" />
              </figure>
            )}
            <div className="card-body">
              {card.title && <h3 className="font-semibold text-sm">{card.title}</h3>}
              {card.subTitle && <p className="text-xs opacity-60">{card.subTitle}</p>}
            </div>
          </div>
        ))}
      </div>
      {ctas && <div className="text-center mt-8"><ButtonGroup ctas={ctas} colors={colors} className="justify-center" /></div>}
    </SectionWrapper>
  );
}

// design5 — Feature Highlight (first card large)
function CardsFeature({ title, subTitle, description, cards, ctas, colors }: CardsProps) {
  const [featured, ...rest] = cards?.filter(Boolean) ?? [];
  return (
    <SectionWrapper colors={colors}>
      <SectionHeader title={title} subTitle={subTitle} description={description} colors={colors} />
      {featured && (
        <div className={`card md:card-side shadow-lg mb-6 ${colors.card}`}>
          {featured.media?.[0] && (
            <figure className="md:w-1/2">
              <img src={featured.media[0]?.url} alt={featured.media[0]?.alternativeText ?? ""} className="w-full h-64 md:h-full object-cover" />
            </figure>
          )}
          <div className="card-body md:w-1/2">
            {featured.subTitle && <p className={`text-xs font-semibold uppercase tracking-widest ${colors.accent}`}>{featured.subTitle}</p>}
            {featured.title && <h3 className="card-title text-2xl">{featured.title}</h3>}
            {featured.description && <p className="opacity-70">{featured.description}</p>}
            {featured.ctas && <div className="card-actions mt-4"><ButtonGroup ctas={featured.ctas} colors={colors} /></div>}
          </div>
        </div>
      )}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((card) => card && <CardItem key={card.id} card={card} colors={colors} />)}
        </div>
      )}
      {ctas && <div className="text-center mt-10"><ButtonGroup ctas={ctas} colors={colors} className="justify-center" /></div>}
    </SectionWrapper>
  );
}

function CardItem({ card, colors }: { card: ComponentPartsCards; colors: ReturnType<typeof getColorClasses> }) {
  return (
    <div className={`card shadow-sm h-full ${colors.card}`}>
      {card.media?.[0] && (
        <figure className="aspect-video">
          <img src={card.media[0]?.url} alt={card.media[0]?.alternativeText ?? ""} className="w-full h-full object-cover" />
        </figure>
      )}
      <div className="card-body">
        {card.subTitle && <p className={`text-xs font-semibold uppercase tracking-widest ${colors.accent}`}>{card.subTitle}</p>}
        {card.title && <h3 className="card-title text-lg">{card.title}</h3>}
        {card.description && <p className="text-sm opacity-70">{card.description}</p>}
        {card.keyVal && card.keyVal.filter(Boolean).length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {card.keyVal.filter(Boolean).map((kv) => kv && (
              <span key={kv.id} className="text-xs opacity-60">{kv.key}: <strong>{kv.value}</strong></span>
            ))}
          </div>
        )}
        {card.ctas && (
          <div className="card-actions mt-4">
            <ButtonGroup ctas={card.ctas} colors={colors} size="btn-sm" />
          </div>
        )}
      </div>
    </div>
  );
}
