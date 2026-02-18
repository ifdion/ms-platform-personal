import { ComponentSectionsPropertyDetail } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";

const DUMMY_PROPERTY = {
  title: "Modern Villa Kemang",
  price: "Rp 15.5 Miliar",
  area: "Jakarta Selatan",
  beds: 4, baths: 3, size: "450 m²", land: "600 m²",
  type: "Villa", certificate: "SHM",
  desc: "Stunning modern villa located in the prestigious Kemang area. Features open-plan living, private pool, and premium finishes throughout. Close to international schools and shopping centers.",
  features: ["Private Pool", "2-Car Garage", "Smart Home System", "Generator", "CCTV", "Water Treatment"],
};

function PropertyInfoCard({ colors }: { colors: ReturnType<typeof getColorClasses> }) {
  return (
    <div className={`card shadow-lg ${colors.card}`}>
      <div className="card-body">
        <p className={`text-2xl font-bold ${colors.accent}`}>{DUMMY_PROPERTY.price}</p>
        <div className="flex gap-4 text-sm mt-2 opacity-70">
          <span>🛏 {DUMMY_PROPERTY.beds}</span>
          <span>🚿 {DUMMY_PROPERTY.baths}</span>
          <span>📐 {DUMMY_PROPERTY.size}</span>
        </div>
        <div className="divider my-2" />
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="opacity-60">Type</span><p className="font-semibold">{DUMMY_PROPERTY.type}</p></div>
          <div><span className="opacity-60">Land</span><p className="font-semibold">{DUMMY_PROPERTY.land}</p></div>
          <div><span className="opacity-60">Certificate</span><p className="font-semibold">{DUMMY_PROPERTY.certificate}</p></div>
          <div><span className="opacity-60">Area</span><p className="font-semibold">{DUMMY_PROPERTY.area}</p></div>
        </div>
        <button className={`btn w-full mt-4 ${colors.btn}`}>Contact Agent</button>
        <button className={`btn w-full ${colors.btnOutline}`}>Schedule Visit</button>
      </div>
    </div>
  );
}

export function PropertyDetailSection(props: ComponentSectionsPropertyDetail) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <DetailSidebar colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <DetailTabbed colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <DetailBands colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <DetailCompact colors={colors} />;
    default:
      return <DetailClassic colors={colors} />;
  }
}

type DetailProps = { colors: ReturnType<typeof getColorClasses> };

// design1 — Classic Stacked
function DetailClassic({ colors }: DetailProps) {
  return (
    <SectionWrapper colors={colors} fullWidth>
      <div className="w-full h-72 md:h-96 bg-base-300 flex items-center justify-center mb-0">
        <span className="text-base-content/20 text-lg">Property Gallery</span>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start gap-8">
          <div className="flex-1">
            <h1 className={`text-3xl font-bold ${colors.text}`}>{DUMMY_PROPERTY.title}</h1>
            <p className={`opacity-60 mt-1 ${colors.text}`}>{DUMMY_PROPERTY.area}</p>
            <p className={`text-2xl font-bold mt-3 ${colors.accent}`}>{DUMMY_PROPERTY.price}</p>
            <p className={`mt-4 ${colors.subText}`}>{DUMMY_PROPERTY.desc}</p>
          </div>
          <div className="w-full md:w-72 shrink-0"><PropertyInfoCard colors={colors} /></div>
        </div>
        <div className={`card ${colors.card}`}>
          <div className="card-body">
            <h2 className="card-title">Features & Facilities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
              {DUMMY_PROPERTY.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm">
                  <span className={`badge badge-sm ${colors.badge}`}>✓</span>{f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design2 — Sidebar Layout
function DetailSidebar({ colors }: DetailProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="w-full h-72 bg-base-300 rounded-xl flex items-center justify-center">
            <span className="text-base-content/20">Gallery</span>
          </div>
          <div>
            <h1 className={`text-3xl font-bold ${colors.text}`}>{DUMMY_PROPERTY.title}</h1>
            <p className={`opacity-60 mt-1 ${colors.text}`}>{DUMMY_PROPERTY.area}</p>
            <p className={`mt-4 ${colors.subText}`}>{DUMMY_PROPERTY.desc}</p>
          </div>
          <div className={`card ${colors.card}`}>
            <div className="card-body">
              <h2 className="card-title">Features</h2>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {DUMMY_PROPERTY.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <span className={`badge badge-xs ${colors.badge}`}>✓</span>{f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="lg:sticky lg:top-4 h-fit"><PropertyInfoCard colors={colors} /></div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Tabbed
function DetailTabbed({ colors }: DetailProps) {
  return (
    <SectionWrapper colors={colors} fullWidth>
      <div className="w-full h-64 bg-base-300 flex items-center justify-center">
        <span className="text-base-content/20">Gallery</span>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className={`text-3xl font-bold mb-1 ${colors.text}`}>{DUMMY_PROPERTY.title}</h1>
        <p className={`opacity-60 ${colors.text}`}>{DUMMY_PROPERTY.area} · <span className={colors.accent}>{DUMMY_PROPERTY.price}</span></p>
        <div role="tablist" className="tabs tabs-boxed mt-6 mb-6">
          <input type="radio" name="detail-tabs" role="tab" className="tab" aria-label="Overview" defaultChecked />
          <div role="tabpanel" className="tab-content pt-6">
            <p className={colors.subText}>{DUMMY_PROPERTY.desc}</p>
          </div>
          <input type="radio" name="detail-tabs" role="tab" className="tab" aria-label="Features" />
          <div role="tabpanel" className="tab-content pt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {DUMMY_PROPERTY.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm">
                  <span className={`badge badge-sm ${colors.badge}`}>✓</span>{f}
                </div>
              ))}
            </div>
          </div>
          <input type="radio" name="detail-tabs" role="tab" className="tab" aria-label="Location" />
          <div role="tabpanel" className="tab-content pt-6">
            <div className="h-48 bg-base-300 rounded-xl flex items-center justify-center">
              <span className="opacity-30">Map</span>
            </div>
          </div>
          <input type="radio" name="detail-tabs" role="tab" className="tab" aria-label="Contact" />
          <div role="tabpanel" className="tab-content pt-6 max-w-md">
            <PropertyInfoCard colors={colors} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design4 — Full-Width Bands
function DetailBands({ colors }: DetailProps) {
  return (
    <div className={colors.bg}>
      <div className="w-full h-72 bg-base-300 flex items-center justify-center">
        <span className="text-base-content/20">Gallery</span>
      </div>
      <div className={`py-10 ${colors.bg}`}>
        <div className="max-w-5xl mx-auto px-4">
          <h1 className={`text-3xl font-bold ${colors.text}`}>{DUMMY_PROPERTY.title}</h1>
          <p className={`opacity-60 ${colors.text}`}>{DUMMY_PROPERTY.area}</p>
        </div>
      </div>
      <div className="bg-base-200 py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap gap-8">
            {[{label:"Price",val:DUMMY_PROPERTY.price},{label:"Type",val:DUMMY_PROPERTY.type},{label:"Size",val:DUMMY_PROPERTY.size},{label:"Beds",val:DUMMY_PROPERTY.beds+"BR"},{label:"Cert",val:DUMMY_PROPERTY.certificate}].map(({label,val}) => (
              <div key={label}><p className="text-xs opacity-60 uppercase">{label}</p><p className={`font-bold ${colors.accent}`}>{val}</p></div>
            ))}
          </div>
        </div>
      </div>
      <div className="py-10">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className={`font-bold text-xl mb-4 ${colors.text}`}>Description</h2>
          <p className={colors.subText}>{DUMMY_PROPERTY.desc}</p>
        </div>
      </div>
    </div>
  );
}

// design5 — Compact Card
function DetailCompact({ colors }: DetailProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className={`card shadow-lg max-w-3xl mx-auto ${colors.card}`}>
        <div className="h-56 bg-base-300 rounded-t-xl flex items-center justify-center">
          <span className="text-base-content/20">Gallery</span>
        </div>
        <div className="card-body">
          <h1 className="card-title text-2xl">{DUMMY_PROPERTY.title}</h1>
          <p className="opacity-60 text-sm">{DUMMY_PROPERTY.area}</p>
          <p className={`text-xl font-bold ${colors.accent}`}>{DUMMY_PROPERTY.price}</p>
          <div className="divider my-1" />
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            {[{label:"Type",val:DUMMY_PROPERTY.type},{label:"Size",val:DUMMY_PROPERTY.size},{label:"Land",val:DUMMY_PROPERTY.land},{label:"Certificate",val:DUMMY_PROPERTY.certificate}].map(({label,val}) => (
              <div key={label}><span className="opacity-60">{label}: </span><strong>{val}</strong></div>
            ))}
          </div>
          <div className="divider my-1" />
          <p className="text-sm opacity-70">{DUMMY_PROPERTY.desc}</p>
          <div className="card-actions mt-4">
            <button className={`btn flex-1 ${colors.btn}`}>Contact Agent</button>
            <button className={`btn flex-1 ${colors.btnOutline}`}>Schedule Visit</button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
