"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { SubUnitsSection } from "@/module/page-builder/components/SubUnitsSection";
import { dummySubUnits } from "../_data/dummy";

export default function SubUnitsShowcase() {
  return (
    <ShowcaseLayout
      title="Sub Units Section"
      description="ComponentSectionsSubUnits — 5 designs × 3 color ways"
      render={(template, color) => (
        <SubUnitsSection {...dummySubUnits} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
