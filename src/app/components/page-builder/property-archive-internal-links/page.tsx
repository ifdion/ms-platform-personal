"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { PropertyArchiveInternalLinksSection } from "@/module/page-builder/components/PropertyArchiveInternalLinksSection";
import { dummyPropertyArchiveInternalLinks } from "../_data/dummy";

export default function PropertyArchiveInternalLinksShowcase() {
  return (
    <ShowcaseLayout
      title="Property Archive Internal Links Section"
      description="ComponentSectionsPropertyArchiveInternalLinks — 5 designs × 3 color ways"
      render={(template, color) => (
        <PropertyArchiveInternalLinksSection {...dummyPropertyArchiveInternalLinks} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
