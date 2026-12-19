
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function MarkdownRenderer({ content }) {
  // Normalize incorrectly escaped Markdown characters.
  const normalizedContent = content
    .replace(/\\([*_|#`>])/g, "$1")
    .replace(/\\([.-])/g, "$1")
    .replace(/\\<br\s*\/?>/gi, "\n");

  return (
    <div className="markdown-content">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {normalizedContent}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownRenderer;
