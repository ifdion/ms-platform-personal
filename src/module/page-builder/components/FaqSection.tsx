import { ComponentSectionsFaq } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

export function FaqSection(props: ComponentSectionsFaq) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <FaqTwoColumn {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <FaqTabbed {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <FaqNumbered {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <FaqSearchable {...props} colors={colors} />;
    default:
      return <FaqAccordion {...props} colors={colors} />;
  }
}

type FaqProps = ComponentSectionsFaq & { colors: ReturnType<typeof getColorClasses> };

// design1 — Accordion
function FaqAccordion({ title, subTitle, description, questions, colors }: FaqProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-3xl mx-auto">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-center ${colors.text}`}>{title}</h2>}
        {description && <div className={`mb-10 text-center ${colors.subText}`}><RichText content={description} /></div>}
        <div className="join join-vertical w-full space-y-1">
          {questions?.filter(Boolean).map((q, i) => q && (
            <div key={q.id} className={`collapse collapse-arrow join-item border ${colors.card}`}>
              <input type="radio" name={`faq-accordion`} defaultChecked={i === 0} />
              <div className="collapse-title font-semibold">{q.key}</div>
              <div className="collapse-content">
                <p className="opacity-75 pt-2">{q.value}</p>
                {q.description && <div className="mt-2 opacity-70 text-sm"><RichText content={q.description} /></div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// design2 — Two Column
function FaqTwoColumn({ title, subTitle, description, questions, colors }: FaqProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
          {description && <div className={colors.subText}><RichText content={description} /></div>}
        </div>
        <div className="join join-vertical w-full space-y-1">
          {questions?.filter(Boolean).map((q) => q && (
            <div key={q.id} className={`collapse collapse-arrow join-item border ${colors.card}`}>
              <input type="checkbox" />
              <div className="collapse-title font-semibold">{q.key}</div>
              <div className="collapse-content">
                <p className="opacity-75 pt-2">{q.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Tabbed (group by first word of key)
function FaqTabbed({ title, subTitle, description, questions, colors }: FaqProps) {
  const items = questions?.filter(Boolean) ?? [];
  // Group into chunks of 3
  const groups: typeof items[] = [];
  for (let i = 0; i < items.length; i += 3) {
    groups.push(items.slice(i, i + 3));
  }

  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-center ${colors.text}`}>{title}</h2>}
      {description && <div className={`mb-10 text-center max-w-2xl mx-auto ${colors.subText}`}><RichText content={description} /></div>}
      <div role="tablist" className="tabs tabs-boxed mb-8 justify-center">
        {groups.map((_, gi) => (
          <input
            key={gi}
            type="radio"
            name="faq-tabs"
            role="tab"
            className="tab"
            aria-label={`Group ${gi + 1}`}
            defaultChecked={gi === 0}
          />
        ))}
        {groups.map((group, gi) => (
          <div key={gi} role="tabpanel" className="tab-content pt-6 space-y-4 w-full">
            {group.map((q) => q && (
              <div key={q.id} className={`collapse collapse-arrow border ${colors.card}`}>
                <input type="checkbox" defaultChecked />
                <div className="collapse-title font-semibold">{q.key}</div>
                <div className="collapse-content"><p className="opacity-75 pt-2">{q.value}</p></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design4 — Numbered List
function FaqNumbered({ title, subTitle, description, questions, colors }: FaqProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-3xl mx-auto">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-center ${colors.text}`}>{title}</h2>}
        {description && <div className={`mb-10 text-center ${colors.subText}`}><RichText content={description} /></div>}
        <div className="space-y-8">
          {questions?.filter(Boolean).map((q, i) => q && (
            <div key={q.id} className="flex gap-6">
              <div className={`badge badge-lg ${colors.badge} shrink-0 mt-1 w-8 h-8 text-sm font-bold`}>{i + 1}</div>
              <div>
                <h3 className={`font-semibold text-lg mb-2 ${colors.text}`}>{q.key}</h3>
                <p className={`${colors.subText}`}>{q.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// design5 — Searchable accordion (client-rendered filter hint via CSS)
function FaqSearchable({ title, subTitle, description, questions, colors }: FaqProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-3xl mx-auto">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-center ${colors.text}`}>{title}</h2>}
        {description && <div className={`mb-8 text-center ${colors.subText}`}><RichText content={description} /></div>}
        <label className="input input-bordered flex items-center gap-2 mb-8">
          <svg className="w-4 h-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" className="grow" placeholder="Search questions…" readOnly />
        </label>
        <div className="space-y-2">
          {questions?.filter(Boolean).map((q) => q && (
            <div key={q.id} className={`collapse collapse-plus border ${colors.card}`}>
              <input type="checkbox" />
              <div className="collapse-title font-semibold">{q.key}</div>
              <div className="collapse-content"><p className="opacity-75 pt-2">{q.value}</p></div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
