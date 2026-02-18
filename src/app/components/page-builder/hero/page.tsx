"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { HeroSection } from "@/module/page-builder/components/HeroSection";
import { dummyHero } from "../_data/dummy";

export default function HeroShowcase() {
  return (
    <ShowcaseLayout
      title="Hero Section"
      description="ComponentSectionsHero — 5 designs × 3 color ways"
      render={(template, color) => (
        <HeroSection {...dummyHero} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
