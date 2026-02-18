"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { AgentArchiveFilterSection } from "@/module/page-builder/components/AgentArchiveFilterSection";
import { dummyAgentArchiveFilter } from "../_data/dummy";

export default function AgentArchiveFilterShowcase() {
  return (
    <ShowcaseLayout
      title="Agent Archive Filter Section"
      description="ComponentSectionsAgentArchiveFilter — 5 designs × 3 color ways"
      render={(template, color) => (
        <AgentArchiveFilterSection {...dummyAgentArchiveFilter} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
