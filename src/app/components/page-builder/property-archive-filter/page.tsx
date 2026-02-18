"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { PropertyArchiveFilterSection } from "@/module/page-builder/components/PropertyArchiveFilterSection";
import { dummyPropertyArchiveFilter } from "../_data/dummy";

export default function PropertyArchiveFilterShowcase() {
  return (
    <ShowcaseLayout
      title="Property Archive Filter Section"
      description="ComponentSectionsPropertyArchiveFilter — 5 designs × 3 color ways"
      render={(template, color) => (
        <PropertyArchiveFilterSection {...dummyPropertyArchiveFilter} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
