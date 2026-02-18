import { ComponentSectionsAgentArchive } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";
import { ButtonGroup } from "./shared/ButtonGroup";

const DUMMY_AGENTS = [
  { id: "1", name: "Sarah Johnson", title: "Senior Agent", area: "Jakarta Selatan", listings: 42, avatar: null },
  { id: "2", name: "Michael Chen", title: "Property Consultant", area: "Jakarta Pusat", listings: 31, avatar: null },
  { id: "3", name: "Ayu Pratiwi", title: "Lead Agent", area: "Bali", listings: 58, avatar: null },
  { id: "4", name: "David Tan", title: "Area Specialist", area: "Surabaya", listings: 27, avatar: null },
  { id: "5", name: "Rina Sari", title: "Senior Consultant", area: "Bandung", listings: 35, avatar: null },
  { id: "6", name: "Kevin Lim", title: "Property Expert", area: "Bekasi", listings: 19, avatar: null },
];

function AgentAvatar({ name }: { name: string }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  return (
    <div className="avatar placeholder">
      <div className="bg-neutral text-neutral-content rounded-full w-14 h-14">
        <span className="text-lg font-bold">{initials}</span>
      </div>
    </div>
  );
}

export function AgentArchiveSection(props: ComponentSectionsAgentArchive) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <AgentList {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <AgentFeaturedGrid {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <AgentTable {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <AgentMapList {...props} colors={colors} />;
    default:
      return <AgentGrid {...props} colors={colors} />;
  }
}

type AgentArchiveProps = ComponentSectionsAgentArchive & { colors: ReturnType<typeof getColorClasses> };

// design1 — Grid
function AgentGrid({ title, subTitle, description, ctas, colors }: AgentArchiveProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="text-center max-w-2xl mx-auto mb-12">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
        {description && <div className={colors.subText}><RichText content={description} /></div>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_AGENTS.map((agent) => (
          <div key={agent.id} className={`card shadow-sm text-center ${colors.card}`}>
            <div className="card-body items-center">
              <AgentAvatar name={agent.name} />
              <h3 className="font-bold text-lg mt-2">{agent.name}</h3>
              <p className="text-sm opacity-60">{agent.title}</p>
              <p className="text-sm opacity-60">{agent.area}</p>
              <div className={`badge ${colors.badge} mt-1`}>{agent.listings} listings</div>
              <div className="card-actions mt-3">
                <button className={`btn btn-sm ${colors.btn}`}>View Profile</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {ctas && <div className="text-center mt-10"><ButtonGroup ctas={ctas} colors={colors} className="justify-center" /></div>}
    </SectionWrapper>
  );
}

// design2 — List
function AgentList({ title, subTitle, description, ctas, colors }: AgentArchiveProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
      {description && <div className={`mb-8 ${colors.subText}`}><RichText content={description} /></div>}
      <div className="space-y-3">
        {DUMMY_AGENTS.map((agent) => (
          <div key={agent.id} className={`flex items-center gap-4 p-4 rounded-xl ${colors.card}`}>
            <AgentAvatar name={agent.name} />
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{agent.name}</p>
              <p className="text-sm opacity-60">{agent.title} · {agent.area}</p>
            </div>
            <div className={`badge ${colors.badge} shrink-0`}>{agent.listings} listings</div>
            <button className={`btn btn-sm shrink-0 ${colors.btn}`}>Contact</button>
          </div>
        ))}
      </div>
      {ctas && <div className="mt-8"><ButtonGroup ctas={ctas} colors={colors} /></div>}
    </SectionWrapper>
  );
}

// design3 — Featured + Grid
function AgentFeaturedGrid({ title, subTitle, description, colors }: AgentArchiveProps) {
  const [featured, ...rest] = DUMMY_AGENTS;
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-center ${colors.text}`}>{title}</h2>}
      {description && <div className={`mb-10 text-center ${colors.subText}`}><RichText content={description} /></div>}
      <div className={`card card-side shadow-lg mb-8 ${colors.card}`}>
        <div className="card-body flex-row items-center gap-6">
          <AgentAvatar name={featured.name} />
          <div className="flex-1">
            <div className={`badge badge-sm mb-1 ${colors.badge}`}>Top Agent</div>
            <h3 className="font-bold text-xl">{featured.name}</h3>
            <p className="text-sm opacity-60">{featured.title} · {featured.area}</p>
            <p className="text-sm opacity-60">{featured.listings} active listings</p>
          </div>
          <button className={`btn ${colors.btn}`}>View Profile</button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {rest.map((agent) => (
          <div key={agent.id} className={`card card-compact shadow-sm text-center ${colors.card}`}>
            <div className="card-body items-center">
              <AgentAvatar name={agent.name} />
              <p className="font-semibold text-sm mt-1">{agent.name}</p>
              <p className="text-xs opacity-60">{agent.area}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// design4 — Compact Table
function AgentTable({ title, subTitle, colors }: AgentArchiveProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl font-bold mb-8 ${colors.text}`}>{title}</h2>}
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>Title</th>
              <th>Area</th>
              <th>Listings</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_AGENTS.map((agent) => (
              <tr key={agent.id} className="hover">
                <td>
                  <div className="flex items-center gap-3">
                    <AgentAvatar name={agent.name} />
                    <span className="font-semibold">{agent.name}</span>
                  </div>
                </td>
                <td className="opacity-70">{agent.title}</td>
                <td className="opacity-70">{agent.area}</td>
                <td><span className={`badge ${colors.badge}`}>{agent.listings}</span></td>
                <td><button className={`btn btn-sm ${colors.btn}`}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionWrapper>
  );
}

// design5 — Map + List (placeholder map)
function AgentMapList({ title, subTitle, colors }: AgentArchiveProps) {
  return (
    <SectionWrapper colors={colors} fullWidth>
      <div className="max-w-7xl mx-auto px-4 py-16">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl font-bold mb-8 ${colors.text}`}>{title}</h2>}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 h-[500px]">
        <div className="bg-base-300 flex items-center justify-center">
          <span className="text-base-content/30 text-lg">Map Area</span>
        </div>
        <div className="overflow-y-auto divide-y divide-base-300">
          {DUMMY_AGENTS.map((agent) => (
            <div key={agent.id} className={`flex items-center gap-4 p-4 hover:bg-base-200 cursor-pointer`}>
              <AgentAvatar name={agent.name} />
              <div className="flex-1">
                <p className="font-semibold">{agent.name}</p>
                <p className="text-sm opacity-60">{agent.area} · {agent.listings} listings</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
