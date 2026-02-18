"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { EnquiryFormSection } from "@/module/page-builder/components/EnquiryFormSection";
import { dummyEnquiryForm } from "../_data/dummy";

export default function EnquiryFormShowcase() {
  return (
    <ShowcaseLayout
      title="Enquiry Form Section"
      description="ComponentSectionsEnquiryForm — 5 designs × 3 color ways"
      render={(template, color) => (
        <EnquiryFormSection {...dummyEnquiryForm} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
