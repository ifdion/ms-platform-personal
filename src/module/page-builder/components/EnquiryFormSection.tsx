"use client";
import { ComponentSectionsEnquiryForm } from "../../codegen/ms-cms-gql";
import {
  getColorClasses,
  Enum_Componentpartsdesignoption_Template,
} from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";
import { MediaRenderer } from "./shared/MediaRenderer";
import { ButtonGroup } from "./shared/ButtonGroup";

export function EnquiryFormSection(props: ComponentSectionsEnquiryForm) {
  const colors = getColorClasses(props.design?.color);
  const template =
    props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;

  switch (template) {
    case Enum_Componentpartsdesignoption_Template.Design2:
      return <EnquirySplit {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design3:
      return <EnquiryInline {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design4:
      return <EnquiryModalTrigger {...props} colors={colors} />;
    case Enum_Componentpartsdesignoption_Template.Design5:
      return <EnquiryStepped {...props} colors={colors} />;
    default:
      return <EnquiryCentered {...props} colors={colors} />;
  }
}

type EnquiryProps = ComponentSectionsEnquiryForm & {
  colors: ReturnType<typeof getColorClasses>;
};

function FormFields({
  colors,
}: {
  colors: ReturnType<typeof getColorClasses>;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Full name"
          className="input input-bordered w-full"
        />
        <input
          type="email"
          placeholder="Email address"
          className="input input-bordered w-full"
        />
      </div>
      <input
        type="tel"
        placeholder="Phone number"
        className="input input-bordered w-full"
      />
      <textarea
        placeholder="Your message"
        className="textarea textarea-bordered w-full h-28"
      />
      <button type="submit" className={`btn w-full ${colors.btn}`}>
        Send Enquiry
      </button>
    </div>
  );
}

// design1 — Centered Form Card
function EnquiryCentered({
  title,
  subTitle,
  description,
  colors,
}: EnquiryProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-xl mx-auto">
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body">
            {subTitle && (
              <p
                className={`text-sm font-semibold uppercase tracking-widest ${colors.accent}`}
              >
                {subTitle}
              </p>
            )}
            {title && (
              <h2 className="card-title text-2xl font-bold">{title}</h2>
            )}
            {description && (
              <div className="text-sm opacity-70 mb-4">
                <RichText content={description} />
              </div>
            )}
            <FormFields colors={colors} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design2 — Split Layout
function EnquirySplit({
  title,
  subTitle,
  description,
  media,
  ctas,
  colors,
}: EnquiryProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {subTitle && (
            <p
              className={`text-sm font-semibold uppercase tracking-widest mb-3 ${colors.accent}`}
            >
              {subTitle}
            </p>
          )}
          {title && (
            <h2
              className={`text-3xl md:text-4xl font-bold mb-4 ${colors.text}`}
            >
              {title}
            </h2>
          )}
          {description && (
            <div className={`mb-6 ${colors.subText}`}>
              <RichText content={description} />
            </div>
          )}
          <MediaRenderer media={media} aspectRatio="aspect-video" />
          {ctas && (
            <div className="mt-6">
              <ButtonGroup ctas={ctas} colors={colors} />
            </div>
          )}
        </div>
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body">
            <FormFields colors={colors} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design3 — Inline Banner
function EnquiryInline({ title, subTitle, colors }: EnquiryProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="flex flex-col md:flex-row md:items-end gap-6">
        <div className="shrink-0">
          {subTitle && (
            <p
              className={`text-xs font-semibold uppercase tracking-widest mb-1 ${colors.subText}`}
            >
              {subTitle}
            </p>
          )}
          {title && (
            <h2 className={`text-2xl font-bold ${colors.text}`}>{title}</h2>
          )}
        </div>
        <div className="join flex-1">
          <input
            type="text"
            placeholder="Your name"
            className="input input-bordered join-item w-full"
          />
          <input
            type="email"
            placeholder="Email address"
            className="input input-bordered join-item w-full"
          />
          <button className={`btn join-item ${colors.btn}`}>Enquire</button>
        </div>
      </div>
    </SectionWrapper>
  );
}

// design4 — Modal Trigger
function EnquiryModalTrigger({
  title,
  subTitle,
  description,
  ctas,
  colors,
}: EnquiryProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className={`card shadow-lg max-w-2xl mx-auto ${colors.card}`}>
        <div className="card-body text-center">
          {subTitle && (
            <p
              className={`text-sm font-semibold uppercase tracking-widest ${colors.accent}`}
            >
              {subTitle}
            </p>
          )}
          {title && (
            <h2 className="card-title text-2xl font-bold justify-center">
              {title}
            </h2>
          )}
          {description && (
            <div className="text-sm opacity-70">
              <RichText content={description} />
            </div>
          )}
          <div className="card-actions justify-center mt-4">
            <button
              className={`btn btn-lg ${colors.btn}`}
              onClick={() => {
                const modal = document.getElementById(
                  "enquiry-modal",
                ) as HTMLDialogElement;
                modal?.showModal();
              }}
            >
              {ctas?.[0]?.label ?? "Make an Enquiry"}
            </button>
          </div>
        </div>
      </div>
      <dialog id="enquiry-modal" className="modal">
        <div className="modal-box">
          {title && <h3 className="font-bold text-lg mb-4">{title}</h3>}
          <FormFields colors={colors} />
          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-ghost">Close</button>
            </form>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </SectionWrapper>
  );
}

// design5 — Stepped Form
function EnquiryStepped({ title, subTitle, colors }: EnquiryProps) {
  return (
    <SectionWrapper colors={colors}>
      <div className="max-w-2xl mx-auto">
        {subTitle && (
          <p
            className={`text-sm font-semibold uppercase tracking-widest mb-3 text-center ${colors.accent}`}
          >
            {subTitle}
          </p>
        )}
        {title && (
          <h2 className={`text-3xl font-bold mb-8 text-center ${colors.text}`}>
            {title}
          </h2>
        )}
        <ul className="steps steps-horizontal w-full mb-10">
          <li className="step step-primary">Contact</li>
          <li className="step">Property</li>
          <li className="step">Message</li>
        </ul>
        <div className={`card shadow-lg ${colors.card}`}>
          <div className="card-body space-y-4">
            <p className="font-semibold">Step 1: Your Contact Details</p>
            <input
              type="text"
              placeholder="Full name"
              className="input input-bordered w-full"
            />
            <input
              type="email"
              placeholder="Email address"
              className="input input-bordered w-full"
            />
            <input
              type="tel"
              placeholder="Phone number"
              className="input input-bordered w-full"
            />
            <div className="flex justify-end">
              <button className={`btn ${colors.btn}`}>Next Step →</button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
