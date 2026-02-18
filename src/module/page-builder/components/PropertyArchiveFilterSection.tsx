import { ComponentSectionsPropertyArchiveFilter } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";

export function PropertyArchiveFilterSection(props: ComponentSectionsPropertyArchiveFilter) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <FilterSidebar colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <FilterPills colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <FilterAdvancedDropdown colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <FilterDrawer colors={colors} />;
    default:
      return <FilterHorizontalBar colors={colors} />;
  }
}

type FilterProps = { colors: ReturnType<typeof getColorClasses> };

// design1 — Horizontal Bar
function FilterHorizontalBar({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors} className="border-b border-base-200">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="form-control">
          <label className="label pb-1"><span className="label-text text-xs uppercase font-semibold opacity-60">Location</span></label>
          <input type="text" placeholder="City, area…" className="input input-bordered input-sm w-44" />
        </div>
        <div className="form-control">
          <label className="label pb-1"><span className="label-text text-xs uppercase font-semibold opacity-60">Type</span></label>
          <select className="select select-bordered select-sm w-36">
            <option>All Types</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Commercial</option>
          </select>
        </div>
        <div className="form-control">
          <label className="label pb-1"><span className="label-text text-xs uppercase font-semibold opacity-60">Price</span></label>
          <select className="select select-bordered select-sm w-36">
            <option>Any Price</option>
            <option>Under Rp 5 M</option>
            <option>Rp 5–15 M</option>
            <option>Above Rp 15 M</option>
          </select>
        </div>
        <div className="form-control">
          <label className="label pb-1"><span className="label-text text-xs uppercase font-semibold opacity-60">Beds</span></label>
          <select className="select select-bordered select-sm w-28">
            <option>Any</option>
            <option>1+</option>
            <option>2+</option>
            <option>3+</option>
            <option>4+</option>
          </select>
        </div>
        <button className={`btn btn-sm ${colors.btn}`}>Search</button>
        <button className="btn btn-sm btn-ghost">Reset</button>
      </div>
    </SectionWrapper>
  );
}

// design2 — Sidebar
function FilterSidebar({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className={`card shadow-sm max-w-xs ${colors.card}`}>
        <div className="card-body space-y-5">
          <h3 className="font-bold text-lg">Filter Properties</h3>
          <div>
            <label className="label"><span className="label-text font-semibold">Location</span></label>
            <input type="text" placeholder="City, area, landmark…" className="input input-bordered w-full" />
          </div>
          <div>
            <label className="label"><span className="label-text font-semibold">Property Type</span></label>
            <div className="grid grid-cols-2 gap-2">
              {["House", "Apartment", "Villa", "Land", "Commercial", "Office"].map((t) => (
                <label key={t} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="checkbox checkbox-sm" />
                  <span className="text-sm">{t}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="label"><span className="label-text font-semibold">Price Range</span></label>
            <div className="flex gap-2">
              <input type="text" placeholder="Min" className="input input-bordered input-sm w-full" />
              <input type="text" placeholder="Max" className="input input-bordered input-sm w-full" />
            </div>
          </div>
          <div>
            <label className="label"><span className="label-text font-semibold">Bedrooms</span></label>
            <div className="flex gap-2">
              {["Any", "1+", "2+", "3+", "4+"].map((b, i) => (
                <button key={b} className={`btn btn-xs ${i === 0 ? colors.btn : "btn-outline"}`}>{b}</button>
              ))}
            </div>
          </div>
          <button className={`btn w-full ${colors.btn}`}>Apply Filters</button>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Quick Toggle Pills
function FilterPills({ colors }: FilterProps) {
  const types = ["All", "House", "Apartment", "Villa", "Land", "Commercial"];
  const prices = ["Any", "< Rp 5M", "Rp 5–15M", "> Rp 15M"];
  const beds = ["Any", "1+", "2+", "3+", "4+"];
  return (
    <SectionWrapper colors={colors}>
      <div className="space-y-4">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${colors.subText}`}>Property Type</p>
          <div className="flex flex-wrap gap-2">
            {types.map((t, i) => (
              <button key={t} className={`btn btn-sm ${i === 0 ? colors.btn : `btn-outline`}`}>{t}</button>
            ))}
          </div>
        </div>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${colors.subText}`}>Price Range</p>
          <div className="flex flex-wrap gap-2">
            {prices.map((p, i) => (
              <button key={p} className={`btn btn-sm ${i === 0 ? colors.btn : "btn-outline"}`}>{p}</button>
            ))}
          </div>
        </div>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${colors.subText}`}>Bedrooms</p>
          <div className="flex flex-wrap gap-2">
            {beds.map((b, i) => (
              <button key={b} className={`btn btn-sm ${i === 0 ? colors.btn : "btn-outline"}`}>{b}</button>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design4 — Advanced Dropdown
function FilterAdvancedDropdown({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="flex flex-wrap gap-3 items-center">
        <input type="text" placeholder="Search properties…" className="input input-bordered flex-1 min-w-48" />
        {[
          { label: "Type", options: ["House", "Apartment", "Villa", "Land", "Commercial"] },
          { label: "Price", options: ["< Rp 5M", "Rp 5–15M", "Rp 15–30M", "> Rp 30M"] },
          { label: "Beds", options: ["1+", "2+", "3+", "4+", "5+"] },
          { label: "More", options: ["Furnished", "Pool", "Garage", "Near School"] },
        ].map(({ label, options }) => (
          <div key={label} className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-outline btn-sm">{label} ▾</div>
            <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow bg-base-100 rounded-box w-44">
              {options.map((o) => <li key={o}><label className="flex items-center gap-2"><input type="checkbox" className="checkbox checkbox-xs" />{o}</label></li>)}
            </ul>
          </div>
        ))}
        <button className={`btn btn-sm ${colors.btn}`}>Search</button>
      </div>
    </SectionWrapper>
  );
}

// design5 — Collapsible Drawer (shown inline in showcase)
function FilterDrawer({ colors }: FilterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="flex gap-3 mb-6">
        <input type="text" placeholder="Search properties…" className="input input-bordered flex-1" />
        <label htmlFor="filter-drawer" className={`btn ${colors.btn}`}>Filters ⚙</label>
      </div>
      <div className="drawer">
        <input id="filter-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          <p className={`text-sm opacity-50 ${colors.text}`}>Click "Filters" to open the filter drawer.</p>
        </div>
        <div className="drawer-side z-50">
          <label htmlFor="filter-drawer" className="drawer-overlay" />
          <div className={`min-h-full w-80 p-6 shadow-2xl ${colors.card}`}>
            <h3 className="font-bold text-lg mb-6">Filters</h3>
            <div className="space-y-5">
              <div>
                <label className="label"><span className="label-text font-semibold">Type</span></label>
                <select className="select select-bordered w-full">
                  <option>All Types</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                </select>
              </div>
              <div>
                <label className="label"><span className="label-text font-semibold">Price (Rp M)</span></label>
                <input type="range" min="0" max="100" className="range range-sm" />
              </div>
              <div>
                <label className="label"><span className="label-text font-semibold">Bedrooms</span></label>
                <div className="flex gap-2">
                  {["Any", "1+", "2+", "3+"].map((b) => <button key={b} className="btn btn-xs btn-outline">{b}</button>)}
                </div>
              </div>
              <button className={`btn w-full ${colors.btn}`}>Apply</button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
