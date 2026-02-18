import { ComponentSectionsAgentRegistration } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";
import { MediaRenderer } from "./shared/MediaRenderer";
import { ButtonGroup } from "./shared/ButtonGroup";

export function AgentRegistrationSection(props: ComponentSectionsAgentRegistration) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <AgentRegBanner {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <AgentRegCards {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <AgentRegSteps {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <AgentRegVideo {...props} colors={colors} />;
    default:
      return <AgentRegSplitCta {...props} colors={colors} />;
  }
}

type AgentRegProps = ComponentSectionsAgentRegistration & { colors: ReturnType<typeof getColorClasses> };

const BENEFITS = ["Earn competitive commissions", "Access premium listing tools", "Get leads from 2M+ monthly visitors", "Join 5,000+ top agents nationwide"];

// design1 — Split CTA
function AgentRegSplitCta({ title, subTitle, description, ctas, colors }: AgentRegProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
          {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
          <ul className="space-y-3 mb-8">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3">
                <span className={`badge ${colors.badge}`}>✓</span>
                <span className={`text-sm ${colors.text}`}>{b}</span>
              </li>
            ))}
          </ul>
          <ButtonGroup ctas={ctas} colors={colors} />
        </div>
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body space-y-4">
            <h3 className="font-bold text-lg">Start your application</h3>
            <input type="text" placeholder="Full name" className="input input-bordered w-full" />
            <input type="email" placeholder="Email address" className="input input-bordered w-full" />
            <input type="tel" placeholder="Phone number" className="input input-bordered w-full" />
            <select className="select select-bordered w-full">
              <option>Select your area</option>
              <option>Jakarta</option>
              <option>Bali</option>
              <option>Surabaya</option>
            </select>
            <button className={`btn w-full ${colors.btn}`}>Apply Now</button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design2 — Full-Width Banner
function AgentRegBanner({ title, subTitle, description, ctas, media, colors }: AgentRegProps) {
  return (
    <SectionWrapper colors={colors} fullWidth>
      <div className="relative min-h-64">
        {media?.[0] && (
          <>
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${media[0]?.url})` }} />
            <div className="absolute inset-0 bg-black/50" />
          </>
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row md:items-center gap-8">
          <div className="flex-1">
            {subTitle && <p className="text-sm font-semibold uppercase tracking-widest mb-2 text-white/70">{subTitle}</p>}
            {title && <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white">{title}</h2>}
            {description && <div className="text-white/80"><RichText content={description} /></div>}
          </div>
          <ButtonGroup ctas={ctas} colors={colors} size="btn-lg" />
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Card Stack with benefits
function AgentRegCards({ title, subTitle, description, ctas, colors }: AgentRegProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="text-center max-w-2xl mx-auto mb-12">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
        {description && <div className={colors.subText}><RichText content={description} /></div>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {BENEFITS.map((b, i) => (
          <div key={b} className={`card shadow-sm text-center ${colors.card}`}>
            <div className="card-body items-center">
              <div className={`text-3xl font-bold ${colors.accent}`}>{["💰", "🔧", "📈", "🤝"][i]}</div>
              <p className="text-sm font-medium mt-2">{b}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center">
        <ButtonGroup ctas={ctas} colors={colors} size="btn-lg" className="justify-center" />
      </div>
    </SectionWrapper>
  );
}

// design4 — Timeline Steps
function AgentRegSteps({ title, subTitle, ctas, colors }: AgentRegProps) {
  const steps = [
    { label: "Apply Online", desc: "Fill in your details and submit your application." },
    { label: "Verification", desc: "Our team reviews and verifies your credentials." },
    { label: "Onboarding", desc: "Complete training and get access to all tools." },
    { label: "Start Earning", desc: "List properties and connect with buyers." },
  ];
  return (
    <SectionWrapper colors={colors}>
      {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
      {title && <h2 className={`text-3xl md:text-4xl font-bold mb-10 text-center ${colors.text}`}>{title}</h2>}
      <ul className="steps steps-vertical lg:steps-horizontal w-full mb-12">
        {steps.map((s) => (
          <li key={s.label} className="step step-primary">{s.label}</li>
        ))}
      </ul>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {steps.map((s, i) => (
          <div key={s.label} className={`card shadow-sm ${colors.card}`}>
            <div className="card-body">
              <div className={`badge badge-lg ${colors.badge} w-8 h-8 text-sm font-bold`}>{i + 1}</div>
              <h3 className="font-bold mt-2">{s.label}</h3>
              <p className="text-sm opacity-70">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center">
        <ButtonGroup ctas={ctas} colors={colors} size="btn-lg" className="justify-center" />
      </div>
    </SectionWrapper>
  );
}

// design5 — Video + Form
function AgentRegVideo({ title, subTitle, description, ctas, media, colors }: AgentRegProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <MediaRenderer media={media} aspectRatio="aspect-video" />
          {description && <div className={`mt-4 ${colors.subText}`}><RichText content={description} /></div>}
          {ctas && <div className="mt-4"><ButtonGroup ctas={ctas} colors={colors} /></div>}
        </div>
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-3xl font-bold mb-6 ${colors.text}`}>{title}</h2>}
          <div className={`card shadow-lg ${colors.card}`}>
            <div className="card-body space-y-4">
              <input type="text" placeholder="Full name" className="input input-bordered w-full" />
              <input type="email" placeholder="Email address" className="input input-bordered w-full" />
              <input type="tel" placeholder="Phone number" className="input input-bordered w-full" />
              <button className={`btn w-full ${colors.btn}`}>Apply Now</button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
