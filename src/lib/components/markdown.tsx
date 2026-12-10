import { marked } from "marked";
import { createEffect, createSignal, type Component } from "solid-js";

interface MarkdownRendererProps {
  markdown: string;
}

const MarkdownRenderer: Component<MarkdownRendererProps> = (props) => {
  const [htmlContent, setHtmlContent] = createSignal("");

  createEffect(() => {
    const parsed = marked.parse(props.markdown, { async: false });
    setHtmlContent(typeof parsed === "string" ? parsed : "");
  });

  const formatHtml = (html: string): string => {
    return html
      .replace(/<h1>/g, '<h1 class="text-3xl font-bold my-4 border-b border-primary pb-2">')
      .replace(/<h2>/g, '<h2 class="text-2xl font-semibold my-3 border-b border-base-300 pb-1">')
      .replace(/<h3>/g, '<h3 class="text-xl font-semibold my-2">')
      .replace(/<p>/g, '<p class="leading-relaxed my-2 text-base-content/90">')
      .replace(/<ul>/g, '<ul class="list-disc pl-6 my-2 space-y-1">')
      .replace(/<ol>/g, '<ol class="list-decimal pl-6 my-2 space-y-1">')
      .replace(
        /<blockquote>/g,
        '<blockquote class="border-l-4 border-primary pl-4 py-2 my-3 bg-base-200 rounded-r">'
      )
      .replace(
        /<a href="(https?:\/\/[^"]+)">/g,
        '<a href="$1" class="link link-primary font-medium" target="_blank" rel="noopener noreferrer">'
      )
      .replace(/<table>/g, '<table class="table table-zebra my-4">');
  };

  return <div class="max-w-none" innerHTML={formatHtml(htmlContent())} />;
};

export default MarkdownRenderer;
