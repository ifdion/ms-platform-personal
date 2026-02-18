"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { ModalSection } from "@/module/page-builder/components/ModalSection";
import { dummyModal } from "../_data/dummy";

export default function ModalShowcase() {
  return (
    <ShowcaseLayout
      title="Modal Section"
      description="ComponentSectionsModal — 5 designs × 3 color ways"
      render={(template, color) => (
        <ModalSection {...dummyModal} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
