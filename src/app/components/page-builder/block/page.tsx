"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { BlockSection } from "@/module/page-builder/components/BlockSection";
import { dummyBlock } from "../_data/dummy";

export default function BlockShowcase() {
  return (
    <ShowcaseLayout
      title="Block Section"
      description="ComponentSectionsBlock — 5 designs × 3 color ways"
      render={(template, color) => (
        <BlockSection {...dummyBlock} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
