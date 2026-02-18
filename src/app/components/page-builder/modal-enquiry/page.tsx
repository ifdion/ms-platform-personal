"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { ModalEnquirySection } from "@/module/page-builder/components/ModalEnquirySection";
import { dummyModalEnquiry } from "../_data/dummy";

export default function ModalEnquiryShowcase() {
  return (
    <ShowcaseLayout
      title="Modal Enquiry Section"
      description="ComponentSectionsModalEnquiry — 5 designs × 3 color ways"
      render={(template, color) => (
        <ModalEnquirySection {...dummyModalEnquiry} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
