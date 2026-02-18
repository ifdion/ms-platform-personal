"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { HtmlContentSection } from "@/module/page-builder/components/HtmlContentSection";
import { dummyHtmlContent } from "../_data/dummy";

export default function HtmlContentShowcase() {
  return (
    <ShowcaseLayout
      title="HTML Content Section"
      description="ComponentSectionsHtmlContent — no design variants, prose typography only"
      hasDesign={false}
      render={() => <HtmlContentSection {...dummyHtmlContent} />}
    />
  );
}
