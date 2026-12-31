export default function customHeadingId() {
  const endSingleRegex = /(?: +|^)\{#([a-z][\w-]*)\}$/i;
  const endMultiRegex = / +\{#([a-z][\w-]*)\}$/i;
  const startRegex = /^\{#([a-z][\w-]*)\} +/i;

  return {
    useNewRenderer: true,
    renderer: {
      heading(text, depth) {
        /* istanbul ignore if */
        if (typeof text === 'string') {
          const hasEndId = text.match(endSingleRegex);
          if (hasEndId) {
            return `<h${depth} id="${hasEndId[1]}">${text.replace(endSingleRegex, '')}</h${depth}>\n`;
          }
          const hasStartId = text.match(startRegex);
          if (hasStartId) {
            return `<h${depth} id="${hasStartId[1]}">${text.replace(startRegex, '')}</h${depth}>\n`;
          }
          return false;
        }

        const tokens = text.tokens;
        if (!tokens.length) {
          return false;
        }

        const lastIndex = tokens.length - 1;
        const lastToken = tokens[lastIndex];
        if (lastToken.type === 'text') {
          const regex = tokens.length === 1 ? endSingleRegex : endMultiRegex;
          const hasId = lastToken.text.match(regex);
          if (hasId) {
            const newTokens = tokens.slice();
            newTokens[lastIndex] = { ...lastToken, text: lastToken.text.replace(regex, '') };
            return `<h${text.depth} id="${hasId[1]}">${this.parser.parseInline(newTokens)}</h${text.depth}>\n`;
          }
        }

        const firstToken = tokens[0];
        if (firstToken.type === 'text') {
          const hasId = firstToken.text.match(startRegex);
          if (hasId) {
            const newTokens = tokens.slice();
            newTokens[0] = { ...firstToken, text: firstToken.text.replace(startRegex, '') };
            return `<h${text.depth} id="${hasId[1]}">${this.parser.parseInline(newTokens)}</h${text.depth}>\n`;
          }
        }

        // fallback to original heading renderer
        return false;
      },
    },
  };
}
