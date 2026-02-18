import { ComponentSectionsMortgageCalculator } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

function CalcInputs() {
  return (
    <div className="space-y-4">
      <div className="form-control">
        <label className="label"><span className="label-text font-semibold">Property Price (Rp)</span></label>
        <input type="number" defaultValue={1500000000} className="input input-bordered" />
      </div>
      <div className="form-control">
        <label className="label"><span className="label-text font-semibold">Down Payment (%)</span></label>
        <input type="range" min="10" max="90" defaultValue="20" className="range range-sm" step="5" />
        <div className="flex justify-between text-xs opacity-60"><span>10%</span><span>90%</span></div>
      </div>
      <div className="form-control">
        <label className="label"><span className="label-text font-semibold">Loan Tenure (years)</span></label>
        <div className="flex gap-2">
          {[5, 10, 15, 20, 25, 30].map((y) => (
            <button key={y} className={`btn btn-xs ${y === 20 ? "btn-primary" : "btn-outline"}`}>{y}</button>
          ))}
        </div>
      </div>
      <div className="form-control">
        <label className="label"><span className="label-text font-semibold">Interest Rate (%/year)</span></label>
        <input type="number" defaultValue={6.5} step="0.1" className="input input-bordered" />
      </div>
    </div>
  );
}

function CalcResults({ colors }: { colors: ReturnType<typeof getColorClasses> }) {
  return (
    <div className="space-y-3">
      <div className={`stat rounded-xl ${colors.card}`}>
        <div className="stat-title">Monthly Payment</div>
        <div className={`stat-value text-2xl ${colors.accent}`}>Rp 9.6 Jt</div>
        <div className="stat-desc">For 20 years</div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Loan Amount", value: "Rp 1.2 M" },
          { label: "Down Payment", value: "Rp 300 Jt" },
          { label: "Total Interest", value: "Rp 1.1 M" },
          { label: "Total Cost", value: "Rp 2.3 M" },
        ].map(({ label, value }) => (
          <div key={label} className={`stat rounded-xl ${colors.card}`}>
            <div className="stat-title text-xs">{label}</div>
            <div className={`stat-value text-base ${colors.accent}`}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MortgageCalculatorSection(props: ComponentSectionsMortgageCalculator) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <CalcStacked {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <CalcCard {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <CalcTabbed {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <CalcSliders {...props} colors={colors} />;
    default:
      return <CalcSideBySide {...props} colors={colors} />;
  }
}

type CalcProps = ComponentSectionsMortgageCalculator & { colors: ReturnType<typeof getColorClasses> };

// design1 — Side by Side
function CalcSideBySide({ title, subTitle, description, colors }: CalcProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
      {description && <div className={`mb-8 ${colors.subText}`}><RichText content={description} /></div>}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`card shadow-sm ${colors.card}`}><div className="card-body"><h3 className="card-title mb-4">Loan Details</h3><CalcInputs /></div></div>
        <div><h3 className={`font-bold text-lg mb-4 ${colors.text}`}>Estimated Results</h3><CalcResults colors={colors} /></div>
      </div>
    </SectionWrapper>
  );
}

// design2 — Stacked
function CalcStacked({ title, subTitle, description, colors }: CalcProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-2xl mx-auto">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl font-bold mb-4 text-center ${colors.text}`}>{title}</h2>}
        {description && <div className={`mb-8 text-center ${colors.subText}`}><RichText content={description} /></div>}
        <div className={`card shadow-sm ${colors.card}`}><div className="card-body"><CalcInputs /></div></div>
        <div className="mt-6"><CalcResults colors={colors} /></div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Card Layout
function CalcCard({ title, subTitle, colors }: CalcProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className={`card shadow-lg max-w-3xl mx-auto ${colors.card}`}>
        <div className="card-body">
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className="card-title text-2xl mb-4">{title}</h2>}
          <CalcInputs />
          <div className="divider" />
          <CalcResults colors={colors} />
        </div>
      </div>
    </SectionWrapper>
  );
}

// design4 — Tabbed
function CalcTabbed({ title, subTitle, colors }: CalcProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl font-bold mb-6 ${colors.text}`}>{title}</h2>}
      <div role="tablist" className="tabs tabs-boxed mb-6">
        <input type="radio" name="calc-tabs" role="tab" className="tab" aria-label="Calculate" defaultChecked />
        <div role="tabpanel" className="tab-content pt-6 max-w-2xl"><CalcInputs /><div className="mt-6"><CalcResults colors={colors} /></div></div>
        <input type="radio" name="calc-tabs" role="tab" className="tab" aria-label="Amortization" />
        <div role="tabpanel" className="tab-content pt-6">
          <div className="overflow-x-auto">
            <table className="table table-sm">
              <thead><tr><th>Month</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead>
              <tbody>
                {Array.from({length:5},(_,i)=>(
                  <tr key={i}><td>{i+1}</td><td>Rp 9.6 Jt</td><td>Rp 3.1 Jt</td><td>Rp 6.5 Jt</td><td>Rp 1.197 M</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <input type="radio" name="calc-tabs" role="tab" className="tab" aria-label="Compare Banks" />
        <div role="tabpanel" className="tab-content pt-6"><p className="opacity-50">Bank comparison coming soon.</p></div>
      </div>
    </SectionWrapper>
  );
}

// design5 — Interactive Sliders
function CalcSliders({ title, subTitle, colors }: CalcProps) {
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl font-bold mb-10 text-center ${colors.text}`}>{title}</h2>}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-2 space-y-8">
          {[
            { label: "Property Price", min: "Rp 500 Jt", max: "Rp 10 M", val: 60 },
            { label: "Down Payment", min: "10%", max: "80%", val: 20 },
            { label: "Loan Tenure", min: "5 yrs", max: "30 yrs", val: 65 },
            { label: "Interest Rate", min: "3%", max: "15%", val: 40 },
          ].map(({ label, min, max, val }) => (
            <div key={label}>
              <div className="flex justify-between mb-1">
                <span className={`text-sm font-semibold ${colors.text}`}>{label}</span>
                <span className={`text-sm font-bold ${colors.accent}`}>Rp 1.5 M / 20%</span>
              </div>
              <input type="range" min="0" max="100" defaultValue={val} className={`range range-sm w-full`} />
              <div className="flex justify-between text-xs opacity-50 mt-1"><span>{min}</span><span>{max}</span></div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <div className={`stat rounded-2xl shadow-lg ${colors.card}`}>
            <div className="stat-title">Monthly Payment</div>
            <div className={`stat-value text-3xl font-black ${colors.accent}`}>Rp 9.6 Jt</div>
            <div className="stat-desc">Over 20 years</div>
          </div>
          <div className="mt-4 space-y-2">
            {[["Total Cost","Rp 2.3 M"],["Total Interest","Rp 1.1 M"]].map(([l,v])=>(
              <div key={l} className={`flex justify-between text-sm px-2 py-1 rounded ${colors.card}`}>
                <span className="opacity-60">{l}</span><strong className={colors.accent}>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
