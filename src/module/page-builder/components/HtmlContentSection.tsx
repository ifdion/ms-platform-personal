import { ComponentSectionsHtmlContent } from "../../codegen/ms-cms-gql";

export function HtmlContentSection({ title, content }: ComponentSectionsHtmlContent) {
  return (
    <section className="bg-base-100 text-base-content">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16">
        {title && <h2 className="text-3xl font-bold mb-6">{title}</h2>}
        {content && (
          <div
            className="prose prose-base max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}
      </div>
    </section>
  );
}
