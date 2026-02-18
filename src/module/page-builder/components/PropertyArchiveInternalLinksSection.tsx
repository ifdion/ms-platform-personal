import { ComponentSectionsPropertyArchiveInternalLinks } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

const DUMMY_LINKS = [
  { group: "Jakarta", links: ["Rumah di Jakarta Selatan", "Apartemen di SCBD", "Villa di Kemang", "Ruko di Sudirman"] },
  { group: "Bali", links: ["Villa di Seminyak", "Tanah di Ubud", "Apartemen di Kuta", "Villa di Nusa Dua"] },
  { group: "Surabaya", links: ["Rumah di Surabaya Barat", "Apartemen di Darmo", "Ruko di Wonokromo"] },
];

const ALL_LINKS = DUMMY_LINKS.flatMap((g) => g.links.map((l) => ({ group: g.group, label: l })));

export function PropertyArchiveInternalLinksSection(props: ComponentSectionsPropertyArchiveInternalLinks) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <LinksTagCloud {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <LinksCategorized {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <LinksScrollPills {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <LinksAccordion {...props} colors={colors} />;
    default:
      return <LinksGrid {...props} colors={colors} />;
  }
}

type LinksProps = ComponentSectionsPropertyArchiveInternalLinks & { colors: ReturnType<typeof getColorClasses> };

// design1 — Link Grid
function LinksGrid({ title, subTitle, description, colors }: LinksProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-2xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
      {description && <div className={`mb-8 ${colors.subText}`}><RichText content={description} /></div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DUMMY_LINKS.map(({ group, links }) => (
          <div key={group} className={`card shadow-sm ${colors.card}`}>
            <div className="card-body">
              <h3 className="font-bold mb-3">{group}</h3>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l}><a href="#" className={`text-sm link link-hover ${colors.accent}`}>{l}</a></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design2 — Tag Cloud
function LinksTagCloud({ title, subTitle, colors }: LinksProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-2xl font-bold mb-8 ${colors.text}`}>{title}</h2>}
      <div className="flex flex-wrap gap-2">
        {ALL_LINKS.map(({ label }, i) => (
          <a key={i} href="#" className={`badge badge-lg ${i % 3 === 0 ? colors.badge : "badge-outline"} cursor-pointer hover:opacity-80 transition-opacity py-3 px-4`}>
            {label}
          </a>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design3 — Categorized Lists
function LinksCategorized({ title, subTitle, colors }: LinksProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-2xl font-bold mb-8 ${colors.text}`}>{title}</h2>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {DUMMY_LINKS.map(({ group, links }) => (
          <div key={group}>
            <h3 className={`font-bold border-b pb-2 mb-3 ${colors.text}`}>{group}</h3>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l} className="flex items-center gap-2">
                  <span className={`text-xs ${colors.accent}`}>→</span>
                  <a href="#" className={`text-sm link link-hover ${colors.text}`}>{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design4 — Horizontal Scroll Pills
function LinksScrollPills({ title, subTitle, colors }: LinksProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-2xl font-bold mb-6 ${colors.text}`}>{title}</h2>}
      <div className="overflow-x-auto pb-3">
        <div className="flex gap-2 w-max">
          {ALL_LINKS.map(({ label }, i) => (
            <a key={i} href="#" className={`btn btn-sm whitespace-nowrap ${i % 4 === 0 ? colors.btn : "btn-outline"}`}>{label}</a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// design5 — Accordion Groups
function LinksAccordion({ title, subTitle, colors }: LinksProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-2xl font-bold mb-8 ${colors.text}`}>{title}</h2>}
      <div className="space-y-2 max-w-2xl">
        {DUMMY_LINKS.map(({ group, links }, i) => (
          <div key={group} className={`collapse collapse-arrow border ${colors.card}`}>
            <input type="checkbox" defaultChecked={i === 0} />
            <div className="collapse-title font-semibold">{group}</div>
            <div className="collapse-content">
              <div className="grid grid-cols-2 gap-1 pt-2">
                {links.map((l) => (
                  <a key={l} href="#" className={`text-sm link link-hover ${colors.accent}`}>{l}</a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
