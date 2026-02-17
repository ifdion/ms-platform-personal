import { Maybe } from "../codegen/core-gql";
import { PageSectionsDynamicZone } from "../codegen/ms-cms-gql";

export const PageBuilder = ({
  sections,
}: {
  sections: Maybe<PageSectionsDynamicZone>[];
}) => {
  return (
    <div>
      <p>PageBuilder</p>
      <pre>{JSON.stringify(sections, null, 2)}</pre>
    </div>
  );
};
