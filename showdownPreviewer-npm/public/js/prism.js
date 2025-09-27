import Prism from "prismjs";
export class _PrismExtension {
    static highlight;
    constructor() {
    }
    static highlighting() {
        this.highlight = (code, lang) => {
            if (lang && Prism.languages[lang]) {
                return Prism.highlight(code, Prism.languages[lang], lang);
            }
            return code;
        };
        const sintaxlight = this.highlight;
        return ({
            type: "output",
            regex: /<pre><code class="language-([^"]+)">([\s\S]+?)<\/code><\/pre>/g,
            replace: ((_match, lang, code) => {
                const decodedCode = code.replace(/&amp;/g, "&").replace(/&lt;/g, "<")
                    .replace(/&gt;/g, ">");
                if (typeof sintaxlight === "function") {
                    const highlightedCode = sintaxlight(decodedCode, lang);
                    return `<pre class="language-${lang}"><code class="language-${lang}">${highlightedCode}</code></pre>`;
                }
                return `<pre class="language-${lang}"><code class="language-${lang}">${this.highlight}</code></pre>`;
            }),
        });
    }
}
//# sourceMappingURL=prism.js.map