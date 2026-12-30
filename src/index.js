export default function customHeadingId() {
  return {
    useNewRenderer: true,
    renderer: {
      heading(text, depth) {
        /* istanbul ignore if */
        if (typeof text === 'string') {
          const headingIdRegex = /(?: +|^)\{#([a-z][\w-]*)\}(?: +|$)/i;
          const hasId = text.match(headingIdRegex);
          if (!hasId) {
            return false;
          }
          return `<h${depth} id="${hasId[1]}">${text.replace(headingIdRegex, '')}</h${depth}>\n`;
        }

        const tokens = text.tokens;
        for (let i = 0; i < tokens.length; i++) {
          const token = tokens[i];
          if (token.type !== 'text') {
            continue;
          }
          const start = i === 0 ? '(?: +|^)' : ' +';
          const end = i === tokens.length - 1 ? '(?: +|$)' : ' +';
          const tokenRegex = new RegExp(`${start}\\{#([a-z][\\w-]*)\\}${end}`, 'i');
          const hasId = token.text.match(tokenRegex);
          if (hasId) {
            const newTokens = tokens.slice();
            newTokens[i] = { ...token, text: token.text.replace(tokenRegex, '') };
            return `<h${text.depth} id="${hasId[1]}">${this.parser.parseInline(newTokens)}</h${text.depth}>\n`;
          }
        }
        // fallback to original heading renderer
        return false;
      },
    },
  };
}
