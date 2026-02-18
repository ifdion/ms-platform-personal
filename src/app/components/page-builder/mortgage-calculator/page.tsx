"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { MortgageCalculatorSection } from "@/module/page-builder/components/MortgageCalculatorSection";
import { dummyMortgageCalculator } from "../_data/dummy";

export default function MortgageCalculatorShowcase() {
  return (
    <ShowcaseLayout
      title="Mortgage Calculator Section"
      description="ComponentSectionsMortgageCalculator — 5 designs × 3 color ways"
      render={(template, color) => (
        <MortgageCalculatorSection {...dummyMortgageCalculator} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
