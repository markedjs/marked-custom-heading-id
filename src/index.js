export default function customHeadingId() {
  return {
    useNewRenderer: true,
    renderer: {
      heading(text, depth) {
        let source = text;
        /* istanbul ignore else */
        if (typeof text !== 'string') {
          depth = text.depth;
          source = text.text;
        }
        const headingIdRegex = /(?: +|^)\{#([a-z][\w-]*)\}(?: +|$)/i;
        const hasId = source.match(headingIdRegex);
        if (!hasId) {
          // fallback to original heading renderer
          return false;
        }
        /* istanbul ignore else */
        if (typeof text !== 'string') {
          text = this.parser.parseInline(text.tokens);
        }
        // find this id again, because an escaped `\{#id}` looks the same once it is rendered
        const customIdRegex = new RegExp(`(?: +|^)\\{#${hasId[1]}\\}(?: +|$)`);
        return `<h${depth} id="${hasId[1]}">${text.replace(customIdRegex, '')}</h${depth}>\n`;
      },
    },
  };
}
