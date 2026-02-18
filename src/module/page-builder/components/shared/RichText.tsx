// Renders Strapi v5 JSON rich-text (Lexical/blocks format) as HTML
type RichTextNode = {
  type: string;
  children?: RichTextNode[];
  text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  url?: string;
  level?: number;
  format?: string;
};

function renderNode(node: RichTextNode, key: number): React.ReactNode {
  if (node.type === "text") {
    let content: React.ReactNode = node.text ?? "";
    if (node.bold) content = <strong key={key}>{content}</strong>;
    if (node.italic) content = <em key={key}>{content}</em>;
    if (node.underline) content = <u key={key}>{content}</u>;
    if (node.strikethrough) content = <s key={key}>{content}</s>;
    return content;
  }

  const children = node.children?.map((child, i) => renderNode(child, i));

  switch (node.type) {
    case "paragraph":
      return (
        <p key={key} className="mb-4 last:mb-0">
          {children}
        </p>
      );
    case "heading": {
      const level = node.level ?? 2;
      const headingClasses = "font-bold mb-3";
      if (level === 1)
        return (
          <h1 key={key} className={headingClasses}>
            {children}
          </h1>
        );
      if (level === 2)
        return (
          <h2 key={key} className={headingClasses}>
            {children}
          </h2>
        );
      if (level === 3)
        return (
          <h3 key={key} className={headingClasses}>
            {children}
          </h3>
        );
      if (level === 4)
        return (
          <h4 key={key} className={headingClasses}>
            {children}
          </h4>
        );
      if (level === 5)
        return (
          <h5 key={key} className={headingClasses}>
            {children}
          </h5>
        );
      return (
        <h6 key={key} className={headingClasses}>
          {children}
        </h6>
      );
    }
    case "list":
      return node.format === "ordered" ? (
        <ol key={key} className="list-decimal list-inside mb-4 space-y-1">
          {children}
        </ol>
      ) : (
        <ul key={key} className="list-disc list-inside mb-4 space-y-1">
          {children}
        </ul>
      );
    case "listitem":
      return <li key={key}>{children}</li>;
    case "link":
      return (
        <a key={key} href={node.url} className="link link-hover">
          {children}
        </a>
      );
    case "quote":
      return (
        <blockquote
          key={key}
          className="border-l-4 border-current pl-4 italic mb-4"
        >
          {children}
        </blockquote>
      );
    case "code":
      return (
        <code key={key} className="bg-base-300 px-1 rounded text-sm">
          {children}
        </code>
      );
    default:
      return <span key={key}>{children}</span>;
  }
}

interface RichTextProps {
  content?: any;
  className?: string;
}

export function RichText({ content, className = "" }: RichTextProps) {
  if (!content) return null;

  const nodes: RichTextNode[] = Array.isArray(content) ? content : [];

  return (
    <div className={`prose-sm max-w-none ${className}`}>
      {nodes.map((node, i) => renderNode(node, i))}
    </div>
  );
}
