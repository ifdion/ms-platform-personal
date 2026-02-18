"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { CardsSection } from "@/module/page-builder/components/CardsSection";
import { dummyCards } from "../_data/dummy";

export default function CardsShowcase() {
  return (
    <ShowcaseLayout
      title="Cards Section"
      description="ComponentSectionsCards — 5 designs × 3 color ways"
      render={(template, color) => (
        <CardsSection {...dummyCards} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
