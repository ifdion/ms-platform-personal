"use client";
import { ComponentSectionsModal } from "../../codegen/ms-cms-gql";
import {
  getColorClasses,
  Enum_Componentpartsdesignoption_Template,
} from "../types";
import { SectionWrapper } from "./shared/SectionWrapper";
import { RichText } from "./shared/RichText";

export function ModalSection(props: ComponentSectionsModal) {
  const colors = getColorClasses(props.design?.color);
  const template =
    props.design?.template ?? Enum_Componentpartsdesignoption_Template.Design1;
  const id = `modal-${props.id}`;

  return (
    <SectionWrapper colors={colors}>
      <div className="flex flex-col items-center gap-4">
        <p className={`text-sm opacity-60 ${colors.text}`}>
          Modal: <strong>{template}</strong>
        </p>
        <button
          className={`btn ${colors.btn}`}
          onClick={() =>
            (document.getElementById(id) as HTMLDialogElement)?.showModal()
          }
        >
          Open Modal ({template})
        </button>
      </div>

      {template === Enum_Componentpartsdesignoption_Template.Design1 && (
        <dialog id={id} className="modal">
          <div className="modal-box">
            {props.title && (
              <h3 className="font-bold text-lg">{props.title}</h3>
            )}
            {props.subTitle && (
              <p className="text-sm opacity-60 mt-1">{props.subTitle}</p>
            )}
            {props.description && (
              <div className="py-4 text-sm opacity-80">
                <RichText content={props.description} />
              </div>
            )}
            <div className="modal-action">
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {template === Enum_Componentpartsdesignoption_Template.Design2 && (
        <dialog id={id} className="modal modal-bottom">
          <div className="modal-box">
            {props.title && (
              <h3 className="font-bold text-lg">{props.title}</h3>
            )}
            {props.description && (
              <div className="py-4 text-sm opacity-80">
                <RichText content={props.description} />
              </div>
            )}
            <div className="modal-action">
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {template === Enum_Componentpartsdesignoption_Template.Design3 && (
        <dialog id={id} className="modal">
          <div className="modal-box max-w-sm ml-auto rounded-none h-full flex flex-col justify-between">
            {props.title && (
              <h3 className="font-bold text-lg">{props.title}</h3>
            )}
            {props.description && (
              <div className="py-4 text-sm opacity-80 flex-1">
                <RichText content={props.description} />
              </div>
            )}
            <div className="modal-action">
              <form method="dialog">
                <button className="btn btn-block">Close</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {template === Enum_Componentpartsdesignoption_Template.Design4 && (
        <dialog id={id} className="modal">
          <div className="modal-box w-11/12 max-w-5xl h-[80vh]">
            {props.title && (
              <h3 className="font-bold text-2xl">{props.title}</h3>
            )}
            {props.description && (
              <div className="py-4 opacity-80">
                <RichText content={props.description} />
              </div>
            )}
            <div className="modal-action">
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      )}

      {template === Enum_Componentpartsdesignoption_Template.Design5 && (
        <dialog id={id} className="modal">
          <div className="modal-box max-w-sm">
            <div
              className={`alert ${colors.badge === "badge-primary" ? "alert-info" : "alert-success"}`}
            >
              {props.title && <span className="font-bold">{props.title}</span>}
            </div>
            {props.description && (
              <div className="py-4 text-sm opacity-80">
                <RichText content={props.description} />
              </div>
            )}
            <div className="modal-action">
              <form method="dialog">
                <button className="btn btn-sm">Dismiss</button>
              </form>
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
