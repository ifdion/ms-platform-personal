"use client";
import { ComponentSectionsModalEnquiry } from "../../codegen/ms-cms-gql";
import {
  getColorClasses,
  Enum_Componentpartsdesignoption_Template,
} from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

export function ModalEnquirySection(props: ComponentSectionsModalEnquiry) {
  const colors = getColorClasses(props.design?.color);
  const template =
    props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;
  const id = `modal-enquiry-${props.id}`;

  function FormFields() {
    return (
      <div className="space-y-3">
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
        <textarea
          placeholder="Your message…"
          className="textarea textarea-bordered w-full h-24"
        />
        <button className={`btn w-full ${colors.btn}`}>Send Enquiry</button>
      </div>
    );
  }

  return (
    <SectionWrapper colors={colors}>
      <div className="flex flex-col items-center gap-4">
        <p className={`text-sm opacity-60 ${colors.text}`}>
          Enquiry Modal: <strong>{template}</strong>
        </p>
        <button
          className={`btn ${colors.btn}`}
          onClick={() =>
            (document.getElementById(id) as HTMLDialogElement)?.showModal()
          }
        >
          Enquire Now
        </button>
      </div>

      {/* design1 — Standard */}
      {template === Enum_Componentpartsdesignoption_Template.Design1 && (
        <dialog id={id} className="modal">
          <div className="modal-box">
            {props.title && (
              <h3 className="font-bold text-xl mb-1">{props.title}</h3>
            )}
            {props.subTitle && (
              <p className="text-sm opacity-60 mb-4">{props.subTitle}</p>
            )}
            <FormFields />
            <div className="modal-action">
              <form method="dialog">
                <button className="btn btn-ghost">Cancel</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {/* design2 — Split */}
      {template === Enum_Componentpartsdesignoption_Template.Design2 && (
        <dialog id={id} className="modal">
          <div className="modal-box w-11/12 max-w-3xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                {props.title && (
                  <h3 className="font-bold text-xl mb-2">{props.title}</h3>
                )}
                {props.description && (
                  <div className="text-sm opacity-70">
                    <RichText content={props.description} />
                  </div>
                )}
              </div>
              <FormFields />
            </div>
            <div className="modal-action">
              <form method="dialog">
                <button className="btn btn-ghost">Cancel</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {/* design3 — Bottom Sheet */}
      {template === Enum_Componentpartsdesignoption_Template.Design3 && (
        <dialog id={id} className="modal modal-bottom">
          <div className="modal-box">
            {props.title && (
              <h3 className="font-bold text-lg mb-4">{props.title}</h3>
            )}
            <FormFields />
            <div className="modal-action">
              <form method="dialog">
                <button className="btn btn-ghost">Cancel</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {/* design4 — Minimal */}
      {template === Enum_Componentpartsdesignoption_Template.Design4 && (
        <dialog id={id} className="modal">
          <div className="modal-box max-w-sm">
            {props.title && (
              <h3 className="font-bold text-lg mb-4">{props.title}</h3>
            )}
            <div className="space-y-3">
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
              <button className={`btn w-full ${colors.btn}`}>Send</button>
            </div>
            <div className="modal-action">
              <form method="dialog">
                <button className="btn btn-ghost btn-sm">Cancel</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {/* design5 — Stepped */}
      {template === Enum_Componentpartsdesignoption_Template.Design5 && (
        <dialog id={id} className="modal">
          <div className="modal-box">
            {props.title && (
              <h3 className="font-bold text-lg mb-4">{props.title}</h3>
            )}
            <ul className="steps steps-horizontal w-full mb-6 text-xs">
              <li className="step step-primary">Contact</li>
              <li className="step">Details</li>
              <li className="step">Confirm</li>
            </ul>
            <div className="space-y-3">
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
              <div className="flex justify-between mt-4">
                <form method="dialog">
                  <button className="btn btn-ghost">Cancel</button>
                </form>
                <button className={`btn ${colors.btn}`}>Next →</button>
              </div>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}
    </SectionWrapper>
  );
}
