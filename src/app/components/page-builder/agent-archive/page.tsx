"use client";
import { ShowcaseLayout } from "../_showcase/ShowcaseLayout";
import { AgentArchiveSection } from "@/module/page-builder/components/AgentArchiveSection";
import { dummyAgentArchive } from "../_data/dummy";

export default function AgentArchiveShowcase() {
  return (
    <ShowcaseLayout
      title="Agent Archive Section"
      description="ComponentSectionsAgentArchive — 5 designs × 3 color ways"
      render={(template, color) => (
        <AgentArchiveSection {...dummyAgentArchive} design={{ __typename: "ComponentPartsDesignOption", id: "d", template, color }} />
      )}
    />
  );
}
