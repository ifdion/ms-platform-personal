import { PageSectionsDynamicZone } from "@/module/codegen/ms-cms-gql";
import { getPage } from "@/module/ms-cms/getPage";
import { PageBuilder } from "@/module/page-builder";
import { ThemeProvider } from "@/module/page-builder/components/ThemeProvider";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ domain: string; path: string[] }>;
}) {
  const { domain, path } = await params;
  const pathString = "/" + (path?.join("/") ?? "");
  const page = await getPage(domain, pathString);

  if (!page || !page.sections) notFound();

  return (
    <ThemeProvider
      projectTheme={page.project?.theme}
      pageTheme={page.theme}
    >
      <PageBuilder sections={page.sections as PageSectionsDynamicZone[]} />
    </ThemeProvider>
  );
}
