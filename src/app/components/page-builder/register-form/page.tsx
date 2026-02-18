"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { RegisterFormSection } from "@/module/page-builder/components/RegisterFormSection";
import { dummyRegisterForm } from "../_data/dummy";

export default function RegisterFormShowcase() {
  return (
    <ShowcaseLayout
      title="Register Form Section"
      description="ComponentSectionsRegisterForm — 5 designs × 3 color ways"
      render={(template, color) => (
        <RegisterFormSection {...dummyRegisterForm} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
