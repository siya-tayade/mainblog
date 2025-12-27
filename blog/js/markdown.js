const Markdown = {
  parse(text) {
    if (!text) return '';

    // Escape HTML to prevent XSS (basic)
    let html = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Code Blocks with Language Support (```language code```)
    html = html.replace(/```(\w+)?\s*([\s\S]*?)```/g, (match, lang, code) => {
      const languageClass = lang ? `class="language-${lang}"` : '';
      return `<pre><code ${languageClass}>${code.trim()}</code></pre>`;
    });

    // Inline Code (`code`)
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Headers (# H1 to ###### H6)
    html = html.replace(/^###### (.*$)/gim, '<h6>$1</h6>');
    html = html.replace(/^##### (.*$)/gim, '<h5>$1</h5>');
    html = html.replace(/^#### (.*$)/gim, '<h4>$1</h4>');
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    // Blockquotes (> text)
    html = html.replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>');

    // Bold (**text**)
    html = html.replace(/\*\*(.*)\*\*/gim, '<b>$1</b>');

    // Italic (*text*)
    html = html.replace(/\*(.*)\*/gim, '<i>$1</i>');

    // Links ([text](url))
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank">$1</a>');

    // Images (![alt](url))
    html = html.replace(/!\[([^\]]+)\]\(([^)]+)\)/gim, '<img src="$2" alt="$1" style="max-width:100%; border-radius: 8px; margin: 1rem 0;">');

    // Unordered Lists (- item)
    html = html.replace(/^\s*-\s+(.*)/gim, '<ul><li>$1</li></ul>');
    html = html.replace(/<\/ul>\s*<ul>/gim, '');

    // Ordered Lists (1. item)
    html = html.replace(/^\s*\d+\.\s+(.*)/gim, '<ol><li>$1</li></ol>');
    html = html.replace(/<\/ol>\s*<ol>/gim, '');

    // Paragraphs (double newline)
    html = html.replace(/\n\n/g, '</p><p>');
    
    // Line breaks
    html = html.replace(/\n/g, '<br>');

    // Wrap in p if not already block
    if (!html.startsWith('<')) {
      html = '<p>' + html + '</p>';
    }

    return html;
  }
};
