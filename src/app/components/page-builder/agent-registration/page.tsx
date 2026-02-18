"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { AgentRegistrationSection } from "@/module/page-builder/components/AgentRegistrationSection";
import { dummyAgentRegistration } from "../_data/dummy";

export default function AgentRegistrationShowcase() {
  return (
    <ShowcaseLayout
      title="Agent Registration Section"
      description="ComponentSectionsAgentRegistration — 5 designs × 3 color ways"
      render={(template, color) => (
        <AgentRegistrationSection {...dummyAgentRegistration} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
