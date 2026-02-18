"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { FaqSection } from "@/module/page-builder/components/FaqSection";
import { dummyFaq } from "../_data/dummy";

export default function FaqShowcase() {
  return (
    <ShowcaseLayout
      title="FAQ Section"
      description="ComponentSectionsFaq — 5 designs × 3 color ways"
      render={(template, color) => (
        <FaqSection {...dummyFaq} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
