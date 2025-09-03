import { marked } from "marked";
import { createEffect, createSignal } from "solid-js";

const MarkdownRenderer = (props: any) => {
  const [htmlContent, setHtmlContent] = createSignal("");

  // Convert Markdown to HTML
  const convertMarkdownToHtml = (markdown: string) => {
    const html = marked(markdown);

    // @ts-ignore
    setHtmlContent(html);
  };

  // Run conversion when props.markdown changes
  createEffect(() => {
    convertMarkdownToHtml(props.markdown);
  });

  const applyInlineStyles = (html: string) => {
    return html
      .replace(
        /<h1>/g,
        '<h1 style="color: #2c3e50; font-size: 2.5em; margin: 0.5em 0; border-bottom: 2px solid #e74c3c;">'
      )
      .replace(
        /<h2>/g,
        '<h2 style="color: #34495e; font-size: 2em; margin: 0.5em 0; border-bottom: 1px solid #3498db;">'
      )
      .replace(
        /<h3>/g,
        '<h3 style="color: #7f8c8d; font-size: 1.5em; margin: 0.5em 0;">'
      )
      .replace(
        /<p>/g,
        '<p style="line-height: 1.6; margin: 0.5em 0; color: #555;">'
      )
      .replace(
        /<ul>/g,
        '<ul style="list-style-type: disc; margin-left: 20px; padding-left: 0; color: #555;">'
      )
      .replace(/<li>/g, '<li style="margin: 0.2em 0;">')
      .replace(
        /<strong>/g,
        '<strong style="font-weight: bold; color: #e74c3c;">'
      )
      .replace(/<em>/g, '<em style="font-style: italic; color: #2980b9;">')
      .replace(
        /<blockquote>/g,
        '<blockquote style="border-left: 4px solid #bdc3c7; padding-left: 1em; color: #7f8c8d; margin: 0.5em 0; background-color: #f9f9f9; padding: 10px;">'
      )
      .replace(/<\/blockquote>/g, "</blockquote>")
      .replace(
        /<a href="([^"]+)">([^<]+)<\/a>/g,
        '<a href="$1" style="color: #3498db; text-decoration: none; font-weight: bold;" target="_blank">$2</a>'
      )
      .replace(
        /<table>/g,
        '<table style="width: 100%; border-collapse: collapse; margin: 1em 0;">'
      )
      .replace(
        /<th>/g,
        '<th style="border: 1px solid #bdc3c7; padding: 8px; background-color: #ecf0f1; text-align: left;">'
      )
      .replace(
        /<td>/g,
        '<td style="border: 1px solid #bdc3c7; padding: 8px; color: #555;">'
      );
  };

  return <div innerHTML={applyInlineStyles(htmlContent())} />;
};

export default MarkdownRenderer;
