import { ComponentSectionsRegisterForm } from "../../codegen/ms-cms-gql";
import { getColorClasses, Enum_Componentpartsdesignoption_Template } from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

export function RegisterFormSection(props: ComponentSectionsRegisterForm) {
  const colors = getColorClasses(props.design?.color);
  const template = props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <RegisterSplitInfo {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <RegisterFullWidth {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <RegisterFloating {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <RegisterStepper {...props} colors={colors} />;
    default:
      return <RegisterCentered {...props} colors={colors} />;
  }
}

type RegisterProps = ComponentSectionsRegisterForm & { colors: ReturnType<typeof getColorClasses> };

function RegisterForm({ colors }: { colors: ReturnType<typeof getColorClasses> }) {
  return (
    <div className="space-y-4">
      <input type="text" placeholder="Full name" className="input input-bordered w-full" />
      <input type="email" placeholder="Email address" className="input input-bordered w-full" />
      <input type="tel" placeholder="Phone number" className="input input-bordered w-full" />
      <input type="password" placeholder="Password" className="input input-bordered w-full" />
      <input type="password" placeholder="Confirm password" className="input input-bordered w-full" />
      <button className={`btn w-full ${colors.btn}`}>Create Account</button>
    </div>
  );
}

// design1 — Centered Card
function RegisterCentered({ title, subTitle, description, colors }: RegisterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-md mx-auto">
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body">
            {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest ${colors.accent}`}>{subTitle}</p>}
            {title && <h2 className="card-title text-2xl font-bold">{title}</h2>}
            {description && <div className="text-sm opacity-70 mb-4"><RichText content={description} /></div>}
            <RegisterForm colors={colors} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design2 — Split with Info
function RegisterSplitInfo({ title, subTitle, description, colors }: RegisterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}>{subTitle}</p>}
          {title && <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}>{title}</h2>}
          {description && <div className={`mb-6 ${colors.subText}`}><RichText content={description} /></div>}
          <ul className="space-y-3">
            {["Access exclusive listings", "Save property searches", "Connect with top agents"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className={`badge ${colors.badge}`}>✓</span>
                <span className={colors.text}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body">
            <RegisterForm colors={colors} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Full-Width Banner
function RegisterFullWidth({ title, subTitle, colors }: RegisterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="flex flex-col md:flex-row md:items-end gap-8">
        <div className="shrink-0 md:max-w-sm">
          {subTitle && <p className={`text-xs font-semibold uppercase tracking-widest mb-1 ${colors.subText}`}>{subTitle}</p>}
          {title && <h2 className={`text-2xl font-bold ${colors.text}`}>{title}</h2>}
        </div>
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input type="text" placeholder="Full name" className="input input-bordered" />
          <input type="email" placeholder="Email address" className="input input-bordered" />
          <input type="tel" placeholder="Phone number" className="input input-bordered" />
        </div>
        <button className={`btn shrink-0 ${colors.btn}`}>Register Now</button>
      </div>
    </SectionWrapper>
  );
}

// design4 — Floating Card
function RegisterFloating({ title, subTitle, description, colors }: RegisterProps) {
  return (
    <div className={`relative ${colors.bg} py-24`}>
      <div className="absolute inset-0 bg-gradient-to-br from-base-300/50 to-transparent" />
      <div className="relative max-w-md mx-auto px-4">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl font-bold mb-2 text-center ${colors.text}`}>{title}</h2>}
        {description && <div className={`text-center mb-8 ${colors.subText}`}><RichText content={description} /></div>}
        <div className="card bg-base-100 text-base-content shadow-2xl">
          <div className="card-body">
            <RegisterForm colors={colors} />
          </div>
        </div>
      </div>
    </div>
  );
}

// design5 — Stepper Registration
function RegisterStepper({ title, subTitle, colors }: RegisterProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-2xl mx-auto">
        {subTitle && <p className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}>{subTitle}</p>}
        {title && <h2 className={`text-3xl font-bold mb-8 text-center ${colors.text}`}>{title}</h2>}
        <ul className="steps steps-horizontal w-full mb-10">
          <li className="step step-primary">Account</li>
          <li className="step">Profile</li>
          <li className="step">Preferences</li>
          <li className="step">Done</li>
        </ul>
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body space-y-4">
            <p className="font-semibold">Step 1: Create Your Account</p>
            <input type="email" placeholder="Email address" className="input input-bordered w-full" />
            <input type="password" placeholder="Password" className="input input-bordered w-full" />
            <input type="password" placeholder="Confirm password" className="input input-bordered w-full" />
            <div className="flex justify-end">
              <button className={`btn ${colors.btn}`}>Continue →</button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
