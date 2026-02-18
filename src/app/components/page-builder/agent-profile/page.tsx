"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { AgentProfileSection } from "@/module/page-builder/components/AgentProfileSection";
import { dummyAgentProfile } from "../_data/dummy";

export default function AgentProfileShowcase() {
  return (
    <ShowcaseLayout
      title="Agent Profile Section"
      description="ComponentSectionsAgentProfile — 5 designs × 3 color ways"
      render={(template, color) => (
        <AgentProfileSection {...dummyAgentProfile} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
