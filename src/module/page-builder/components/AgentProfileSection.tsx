import { ComponentSectionsAgentProfile } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";

const DUMMY_AGENT = {
  name: "Sarah Johnson",
  title: "Senior Property Agent",
  area: "Jakarta Selatan",
  phone: "+62 812 3456 7890",
  email: "sarah.johnson@agency.com",
  bio: "With over 10 years of experience in Jakarta's property market, Sarah specializes in premium residential and commercial properties. She has helped hundreds of clients find their dream homes.",
  listings: 42,
  sales: 128,
  rating: 4.9,
  reviews: 87,
};

function AgentAvatarLarge({ name }: { name: string }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  return (
    <div className="avatar placeholder">
      <div className="bg-neutral text-neutral-content rounded-full w-24 h-24">
        <span className="text-3xl font-bold">{initials}</span>
      </div>
    </div>
  );
}

export function AgentProfileSection(props: ComponentSectionsAgentProfile) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <ProfileSidebar colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <ProfileHeroBanner colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <ProfileCompact colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <ProfileTabbed colors={colors} />;
    default:
      return <ProfileClassic colors={colors} />;
  }
}

type ProfileProps = { colors: ReturnType<typeof getColorClasses> };

// design1 — Classic
function ProfileClassic({ colors }: ProfileProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-3xl mx-auto">
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body items-center text-center">
            <AgentAvatarLarge name={DUMMY_AGENT.name} />
            <h1 className="text-2xl font-bold mt-2">{DUMMY_AGENT.name}</h1>
            <p className="opacity-60">{DUMMY_AGENT.title}</p>
            <p className="opacity-60 text-sm">{DUMMY_AGENT.area}</p>
            <div className="flex gap-8 mt-4">
              {[
                { label: "Listings", value: DUMMY_AGENT.listings },
                { label: "Sales", value: DUMMY_AGENT.sales },
                { label: "Rating", value: DUMMY_AGENT.rating },
                { label: "Reviews", value: DUMMY_AGENT.reviews },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <div className={`text-2xl font-bold ${colors.accent}`}>{value}</div>
                  <div className="text-xs opacity-60">{label}</div>
                </div>
              ))}
            </div>
            <div className="divider" />
            <p className="text-sm opacity-70 text-left">{DUMMY_AGENT.bio}</p>
            <div className="card-actions mt-4 justify-center gap-3">
              <button className={`btn ${colors.btn}`}>Contact Agent</button>
              <button className={`btn ${colors.btnOutline}`}>View Listings</button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design2 — Sidebar
function ProfileSidebar({ colors }: ProfileProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={`card shadow-sm h-fit ${colors.card}`}>
          <div className="card-body items-center text-center">
            <AgentAvatarLarge name={DUMMY_AGENT.name} />
            <h2 className="font-bold text-xl mt-2">{DUMMY_AGENT.name}</h2>
            <p className="text-sm opacity-60">{DUMMY_AGENT.title}</p>
            <p className="text-sm opacity-60">{DUMMY_AGENT.area}</p>
            <div className="divider" />
            <div className="w-full space-y-2 text-sm text-left">
              <p className="flex items-center gap-2"><span className="opacity-50">📞</span>{DUMMY_AGENT.phone}</p>
              <p className="flex items-center gap-2"><span className="opacity-50">✉️</span>{DUMMY_AGENT.email}</p>
            </div>
            <button className={`btn w-full mt-4 ${colors.btn}`}>Contact</button>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-6">
          <div className={`card shadow-sm ${colors.card}`}>
            <div className="card-body">
              <h3 className="card-title">About</h3>
              <p className="text-sm opacity-70">{DUMMY_AGENT.bio}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Active Listings", value: DUMMY_AGENT.listings },
              { label: "Total Sales", value: DUMMY_AGENT.sales },
              { label: "Rating", value: `${DUMMY_AGENT.rating}★` },
              { label: "Reviews", value: DUMMY_AGENT.reviews },
            ].map(({ label, value }) => (
              <div key={label} className={`stat rounded-xl shadow-sm ${colors.card}`}>
                <div className="stat-value text-2xl">{value}</div>
                <div className="stat-desc">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Hero Banner
function ProfileHeroBanner({ colors }: ProfileProps) {
  return (
    <div className={colors.bg}>
      <div className={`relative h-48 bg-gradient-to-r from-neutral to-neutral-focus`} />
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <div className="flex flex-col md:flex-row gap-6 -mt-12">
          <div className="avatar placeholder">
            <div className="bg-base-100 text-base-content rounded-full w-24 h-24 border-4 border-base-100 shadow-lg">
              <span className="text-3xl font-bold">{DUMMY_AGENT.name.split(" ").map((n) => n[0]).join("")}</span>
            </div>
          </div>
          <div className="pt-14 md:pt-2 flex-1">
            <h1 className={`text-2xl font-bold ${colors.text}`}>{DUMMY_AGENT.name}</h1>
            <p className={`opacity-60 ${colors.text}`}>{DUMMY_AGENT.title} · {DUMMY_AGENT.area}</p>
          </div>
          <div className="flex gap-3 pt-2 self-end">
            <button className={`btn ${colors.btn}`}>Contact</button>
            <button className={`btn ${colors.btnOutline}`}>Listings</button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { label: "Listings", value: DUMMY_AGENT.listings },
            { label: "Sales", value: DUMMY_AGENT.sales },
            { label: "Rating", value: `${DUMMY_AGENT.rating}★` },
            { label: "Reviews", value: DUMMY_AGENT.reviews },
          ].map(({ label, value }) => (
            <div key={label} className={`stat rounded-xl ${colors.card}`}>
              <div className={`stat-value text-2xl ${colors.accent}`}>{value}</div>
              <div className="stat-desc">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// design4 — Compact Horizontal
function ProfileCompact({ colors }: ProfileProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className={`card card-side shadow-sm ${colors.card}`}>
        <div className="card-body flex-row items-center gap-6">
          <AgentAvatarLarge name={DUMMY_AGENT.name} />
          <div className="flex-1">
            <h2 className="font-bold text-xl">{DUMMY_AGENT.name}</h2>
            <p className="text-sm opacity-60">{DUMMY_AGENT.title} · {DUMMY_AGENT.area}</p>
            <div className="flex gap-6 mt-3">
              <span className="text-sm"><strong className={colors.accent}>{DUMMY_AGENT.listings}</strong> <span className="opacity-60">listings</span></span>
              <span className="text-sm"><strong className={colors.accent}>{DUMMY_AGENT.sales}</strong> <span className="opacity-60">sales</span></span>
              <span className="text-sm"><strong className={colors.accent}>{DUMMY_AGENT.rating}★</strong> <span className="opacity-60">({DUMMY_AGENT.reviews})</span></span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className={`btn btn-sm ${colors.btn}`}>Contact</button>
            <button className={`btn btn-sm ${colors.btnOutline}`}>Listings</button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design5 — Tabbed
function ProfileTabbed({ colors }: ProfileProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-8">
          <AgentAvatarLarge name={DUMMY_AGENT.name} />
          <div>
            <h1 className={`text-2xl font-bold ${colors.text}`}>{DUMMY_AGENT.name}</h1>
            <p className={`opacity-60 ${colors.text}`}>{DUMMY_AGENT.title} · {DUMMY_AGENT.area}</p>
          </div>
        </div>
        <div role="tablist" className="tabs tabs-boxed mb-8">
          <input type="radio" name="profile-tabs" role="tab" className="tab" aria-label="About" defaultChecked />
          <div role="tabpanel" className="tab-content pt-6">
            <p className="opacity-70">{DUMMY_AGENT.bio}</p>
          </div>
          <input type="radio" name="profile-tabs" role="tab" className="tab" aria-label="Listings" />
          <div role="tabpanel" className="tab-content pt-6">
            <p className="opacity-50">Listings will appear here.</p>
          </div>
          <input type="radio" name="profile-tabs" role="tab" className="tab" aria-label="Reviews" />
          <div role="tabpanel" className="tab-content pt-6">
            <p className="opacity-50">Reviews will appear here.</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
