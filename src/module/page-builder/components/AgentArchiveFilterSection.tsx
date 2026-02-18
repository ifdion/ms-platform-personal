import { ComponentSectionsAgentArchiveFilter } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";

export function AgentArchiveFilterSection(props: ComponentSectionsAgentArchiveFilter) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <FilterSidebar colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <FilterPills colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <FilterDropdown colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <FilterCollapsible colors={colors} />;
    default:
      return <FilterHorizontalBar colors={colors} />;
  }
}

type FilterProps = { colors: ReturnType<typeof getColorClasses> };

// design1 — Horizontal Filter Bar
function FilterHorizontalBar({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors} className="border-b border-base-200">
      <div className="flex flex-wrap gap-4 items-end">
        <div className="form-control">
          <label className="label"><span className="label-text text-xs font-semibold uppercase opacity-60">Location</span></label>
          <select className="select select-bordered select-sm w-40">
            <option>All Areas</option>
            <option>Jakarta</option>
            <option>Bali</option>
            <option>Surabaya</option>
          </select>
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text text-xs font-semibold uppercase opacity-60">Specialty</span></label>
          <select className="select select-bordered select-sm w-40">
            <option>All Types</option>
            <option>Residential</option>
            <option>Commercial</option>
          </select>
        </div>
        <div className="form-control flex-1 min-w-48">
          <label className="label"><span className="label-text text-xs font-semibold uppercase opacity-60">Search</span></label>
          <input type="text" placeholder="Agent name…" className="input input-bordered input-sm" />
        </div>
        <button className={`btn btn-sm ${colors.btn}`}>Search</button>
        <button className="btn btn-sm btn-ghost">Clear</button>
      </div>
    </SectionWrapper>
  );
}

// design2 — Sidebar Filter
function FilterSidebar({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className={`card shadow-sm ${colors.card}`}>
        <div className="card-body">
          <h3 className="font-bold text-lg mb-4">Filter Agents</h3>
          <div className="space-y-5">
            <div>
              <label className="label"><span className="label-text font-semibold">Location</span></label>
              <select className="select select-bordered w-full">
                <option>All Areas</option>
                <option>Jakarta</option>
                <option>Bali</option>
                <option>Surabaya</option>
              </select>
            </div>
            <div>
              <label className="label"><span className="label-text font-semibold">Specialty</span></label>
              <div className="space-y-2">
                {["Residential", "Commercial", "Industrial", "Land"].map((s) => (
                  <label key={s} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox checkbox-sm" />
                    <span className="text-sm">{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="label"><span className="label-text font-semibold">Min Listings</span></label>
              <input type="range" min="0" max="100" defaultValue="10" className="range range-sm" />
              <div className="flex justify-between text-xs opacity-60 mt-1"><span>0</span><span>100+</span></div>
            </div>
            <button className={`btn w-full ${colors.btn}`}>Apply Filters</button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Pill Toggles
function FilterPills({ colors }: FilterProps) {
  const areas = ["All", "Jakarta", "Bali", "Surabaya", "Bandung", "Medan", "Makassar"];
  const specialties = ["Residential", "Commercial", "Land", "Industrial"];
  return (
    <SectionWrapper colors={colors}>
      <div className="space-y-4">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${colors.subText}`}>Area</p>
          <div className="flex flex-wrap gap-2">
            {areas.map((a, i) => (
              <button key={a} className={`btn btn-sm ${i === 0 ? colors.btn : "btn-outline"}`}>{a}</button>
            ))}
          </div>
        </div>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${colors.subText}`}>Specialty</p>
          <div className="flex flex-wrap gap-2">
            {specialties.map((s) => (
              <button key={s} className="btn btn-sm btn-outline">{s}</button>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design4 — Dropdown Filter
function FilterDropdown({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="flex flex-wrap gap-3 items-center">
        <span className={`font-semibold ${colors.text}`}>Filter by:</span>
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-outline btn-sm">Area ▾</div>
          <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow bg-base-100 rounded-box w-40">
            {["Jakarta", "Bali", "Surabaya", "Bandung"].map((a) => (
              <li key={a}><a>{a}</a></li>
            ))}
          </ul>
        </div>
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-outline btn-sm">Specialty ▾</div>
          <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow bg-base-100 rounded-box w-44">
            {["Residential", "Commercial", "Land"].map((s) => (
              <li key={s}><a>{s}</a></li>
            ))}
          </ul>
        </div>
        <input type="text" placeholder="Search agents…" className="input input-bordered input-sm flex-1 min-w-48" />
        <button className={`btn btn-sm ${colors.btn}`}>Search</button>
      </div>
    </SectionWrapper>
  );
}

// design5 — Collapsible Filter Groups
function FilterCollapsible({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="space-y-2 max-w-xl">
        {[
          { label: "Location", options: ["Jakarta", "Bali", "Surabaya", "Bandung"] },
          { label: "Specialty", options: ["Residential", "Commercial", "Land", "Industrial"] },
          { label: "Experience", options: ["0–2 years", "3–5 years", "5–10 years", "10+ years"] },
        ].map(({ label, options }) => (
          <div key={label} className={`collapse collapse-arrow border ${colors.card}`}>
            <input type="checkbox" defaultChecked={label === "Location"} />
            <div className="collapse-title font-semibold">{label}</div>
            <div className="collapse-content">
              <div className="space-y-2 pt-2">
                {options.map((o) => (
                  <label key={o} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="checkbox checkbox-sm" />
                    <span className="text-sm">{o}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        ))}
        <button className={`btn btn-sm mt-4 ${colors.btn}`}>Apply</button>
      </div>
    </SectionWrapper>
  );
}
