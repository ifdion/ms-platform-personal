import { ComponentSectionsSubUnits } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

const DUMMY_UNITS = [
  { id: "1", type: "Studio", size: "35 m²", beds: 0, price: "Rp 800 Jt", available: 12, floor: "2–5" },
  { id: "2", type: "1 Bedroom", size: "55 m²", beds: 1, price: "Rp 1.2 M", available: 8, floor: "3–10" },
  { id: "3", type: "2 Bedroom", size: "85 m²", beds: 2, price: "Rp 1.8 M", available: 5, floor: "5–15" },
  { id: "4", type: "3 Bedroom", size: "120 m²", beds: 3, price: "Rp 2.5 M", available: 3, floor: "8–20" },
  { id: "5", type: "Penthouse", size: "200 m²", beds: 4, price: "Rp 5.5 M", available: 1, floor: "21–22" },
];

export function SubUnitsSection(props: ComponentSectionsSubUnits) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <SubUnitsTable {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <SubUnitsComparison {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <SubUnitsAccordion {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <SubUnitsTabs {...props} colors={colors} />;
    default:
      return <SubUnitsGrid {...props} colors={colors} />;
  }
}

type SubUnitsProps = ComponentSectionsSubUnits & { colors: ReturnType<typeof getColorClasses> };

function Header({ title, subTitle, description, colors }: Pick<SubUnitsProps, "title" | "subTitle" | "description" | "colors">) {
  return (
    <div className="mb-10">
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
      {description && <div className={colors.subText}><RichText content={description} /></div>}
    </div>
  );
}

// design1 — Card Grid
function SubUnitsGrid({ title, subTitle, description, colors }: SubUnitsProps) {
  return (
    <SectionWrapper colors={colors}>
      <Header title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {DUMMY_UNITS.map((unit) => (
          <div key={unit.id} className={`card shadow-sm ${colors.card}`}>
            <div className="card-body">
              <h3 className="font-bold">{unit.type}</h3>
              <p className={`text-xl font-bold ${colors.accent}`}>{unit.price}</p>
              <div className="text-sm space-y-1 opacity-70">
                <p>📐 {unit.size}</p>
                <p>🏢 Floor {unit.floor}</p>
                {unit.beds > 0 && <p>🛏 {unit.beds} bed{unit.beds > 1 ? "s" : ""}</p>}
              </div>
              <div className={`badge badge-sm mt-2 ${unit.available <= 2 ? "badge-error" : colors.badge}`}>
                {unit.available} available
              </div>
              <button className={`btn btn-sm mt-3 w-full ${colors.btn}`}>Enquire</button>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design2 — Table View
function SubUnitsTable({ title, subTitle, description, colors }: SubUnitsProps) {
  return (
    <SectionWrapper colors={colors}>
      <Header title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Unit Type</th>
              <th>Size</th>
              <th>Bedrooms</th>
              <th>Floor</th>
              <th>Price</th>
              <th>Available</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_UNITS.map((unit) => (
              <tr key={unit.id} className="hover">
                <td className="font-semibold">{unit.type}</td>
                <td>{unit.size}</td>
                <td>{unit.beds === 0 ? "—" : unit.beds}</td>
                <td>{unit.floor}</td>
                <td className={`font-bold ${colors.accent}`}>{unit.price}</td>
                <td>
                  <span className={`badge badge-sm ${unit.available <= 2 ? "badge-error" : colors.badge}`}>
                    {unit.available}
                  </span>
                </td>
                <td><button className={`btn btn-xs ${colors.btn}`}>Enquire</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionWrapper>
  );
}

// design3 — Comparison Cards
function SubUnitsComparison({ title, subTitle, description, colors }: SubUnitsProps) {
  const selected = DUMMY_UNITS.slice(1, 4);
  return (
    <SectionWrapper colors={colors}>
      <Header title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {selected.map((unit, i) => (
          <div key={unit.id} className={`card shadow-sm ${i === 1 ? "ring-2 ring-primary scale-105" : ""} ${colors.card}`}>
            {i === 1 && <div className={`text-center py-1 text-xs font-bold ${colors.btn === "btn-primary" ? "bg-primary text-primary-content" : "bg-neutral text-neutral-content"} rounded-t-xl`}>Most Popular</div>}
            <div className="card-body items-center text-center">
              <h3 className="font-bold text-lg">{unit.type}</h3>
              <p className={`text-2xl font-black ${colors.accent}`}>{unit.price}</p>
              <div className="divider my-1" />
              <ul className="space-y-2 text-sm w-full text-left">
                <li>✓ {unit.size}</li>
                <li>✓ Floor {unit.floor}</li>
                {unit.beds > 0 && <li>✓ {unit.beds} bedroom{unit.beds > 1 ? "s" : ""}</li>}
                <li>✓ {unit.available} units left</li>
              </ul>
              <button className={`btn w-full mt-4 ${i === 1 ? colors.btn : colors.btnOutline}`}>Select</button>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design4 — Accordion List
function SubUnitsAccordion({ title, subTitle, description, colors }: SubUnitsProps) {
  return (
    <SectionWrapper colors={colors}>
      <Header title={title} subTitle={subTitle} description={description} colors={colors} />
      <div className="space-y-2 max-w-3xl">
        {DUMMY_UNITS.map((unit, i) => (
          <div key={unit.id} className={`collapse collapse-arrow border ${colors.card}`}>
            <input type="checkbox" defaultChecked={i === 0} />
            <div className="collapse-title flex items-center justify-between pr-8">
              <span className="font-semibold">{unit.type}</span>
              <span className={`font-bold ${colors.accent}`}>{unit.price}</span>
            </div>
            <div className="collapse-content">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                <div><p className="text-xs opacity-60">Size</p><p className="font-semibold">{unit.size}</p></div>
                <div><p className="text-xs opacity-60">Floor</p><p className="font-semibold">{unit.floor}</p></div>
                <div><p className="text-xs opacity-60">Bedrooms</p><p className="font-semibold">{unit.beds === 0 ? "Studio" : unit.beds}</p></div>
                <div><p className="text-xs opacity-60">Available</p>
                  <span className={`badge ${unit.available <= 2 ? "badge-error" : colors.badge}`}>{unit.available}</span>
                </div>
              </div>
              <button className={`btn btn-sm mt-4 ${colors.btn}`}>Enquire About This Unit</button>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design5 — Tabs by Type
function SubUnitsTabs({ title, subTitle, description, colors }: SubUnitsProps) {
  return (
    <SectionWrapper colors={colors}>
      <Header title={title} subTitle={subTitle} description={description} colors={colors} />
      <div role="tablist" className="tabs tabs-boxed mb-6">
        {DUMMY_UNITS.map((unit, i) => (
          <>
            <input key={`tab-${unit.id}`} type="radio" name="units-tabs" role="tab" className="tab text-xs" aria-label={unit.type} defaultChecked={i === 0} />
            <div key={`panel-${unit.id}`} role="tabpanel" className="tab-content pt-6">
              <div className={`card shadow-sm max-w-lg ${colors.card}`}>
                <div className="card-body">
                  <h3 className="card-title text-xl">{unit.type}</h3>
                  <p className={`text-2xl font-bold ${colors.accent}`}>{unit.price}</p>
                  <div className="grid grid-cols-2 gap-3 mt-2 text-sm">
                    <div><span className="opacity-60">Size: </span><strong>{unit.size}</strong></div>
                    <div><span className="opacity-60">Floor: </span><strong>{unit.floor}</strong></div>
                    <div><span className="opacity-60">Beds: </span><strong>{unit.beds === 0 ? "Studio" : unit.beds}</strong></div>
                    <div><span className="opacity-60">Available: </span>
                      <span className={`badge badge-sm ${unit.available <= 2 ? "badge-error" : colors.badge}`}>{unit.available}</span>
                    </div>
                  </div>
                  <div className="card-actions mt-4">
                    <button className={`btn ${colors.btn}`}>Enquire Now</button>
                    <button className={`btn ${colors.btnOutline}`}>Download Brochure</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        ))}
      </div>
    </SectionWrapper>
  );
}
