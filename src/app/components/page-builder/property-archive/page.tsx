"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { PropertyArchiveSection } from "@/module/page-builder/components/PropertyArchiveSection";
import { dummyPropertyArchive } from "../_data/dummy";

export default function PropertyArchiveShowcase() {
  return (
    <ShowcaseLayout
      title="Property Archive Section"
      description="ComponentSectionsPropertyArchive — 5 designs × 3 color ways"
      render={(template, color) => (
        <PropertyArchiveSection {...dummyPropertyArchive} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
