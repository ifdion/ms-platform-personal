"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { PropertyGallerySection } from "@/module/page-builder/components/PropertyGallerySection";
import { dummyPropertyGallery } from "../_data/dummy";

export default function PropertyGalleryShowcase() {
  return (
    <ShowcaseLayout
      title="Property Gallery Section"
      description="ComponentSectionsPropertyGallery — 5 designs × 3 color ways"
      render={(template, color) => (
        <PropertyGallerySection {...dummyPropertyGallery} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
