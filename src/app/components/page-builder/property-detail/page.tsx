"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { PropertyDetailSection } from "@/module/page-builder/components/PropertyDetailSection";
import { dummyPropertyDetail } from "../_data/dummy";

export default function PropertyDetailShowcase() {
  return (
    <ShowcaseLayout
      title="Property Detail Section"
      description="ComponentSectionsPropertyDetail — 5 designs × 3 color ways"
      render={(template, color) => (
        <PropertyDetailSection {...dummyPropertyDetail} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
