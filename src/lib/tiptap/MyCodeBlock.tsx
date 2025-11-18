import CodeBlock from "@tiptap/extension-code-block";
import { NodeViewContent, NodeViewWrapper, ReactNodeViewRenderer } from "@tiptap/react";

export const MyCodeBlock = CodeBlock.extend({
  addAttributes() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const attributes = this.parent?.() as any;
    const languageOptions = attributes?.language ?? {};

    return {
      ...attributes,
      filename: {
        default: null,
        rendered: false,
        parseHTML(element: HTMLElement) {
          return element.getAttribute('data-filename');
        }
      },
      language: {
        ...languageOptions,
        parseHTML(element: HTMLElement) {
          const pre = element.tagName.toLowerCase() === 'pre' ? element : element.querySelector('pre');
          if (!pre || typeof languageOptions.parseHTML !== 'function' ) return null;
          return languageOptions.parseHTML(pre);
        },
      }
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(({node, updateAttributes}) => {
      return (
        <NodeViewWrapper>
          <div data-filename={node.attrs.filename}>
            <pre>
              <code className={node.attrs.language ?? ''}>
                <NodeViewContent />
              </code>
            </pre>
          </div>
          <div>
            <input
              placeholder="filename"
              value={node.attrs.filename || ''}
              onChange={e => updateAttributes({ filename: e.target.value })}
            />
            <input
              placeholder="language"
              value={node.attrs.language || ''}
              onChange={e => updateAttributes({ language: e.target.value })}
            />
          </div>
        </NodeViewWrapper>
      )
    });
  },

  parseHTML() {
    const options = this.parent?.();
    return [{
        ...options,
        tag: 'div[data-filename]:has(>pre)',
      }, {
        ...options,
        tag: ':not(div[data-filename]) > pre',
      }
    ]
  },

  renderHTML(options) {
    const children = this.parent?.(options);
    const { HTMLAttributes } = options;

    if (options.node.attrs.filename) {
      return [
        'div',
        {
          ...HTMLAttributes,
          'data-filename': options.node.attrs.filename
        },
        children
      ];
    }

    return this.parent?.(options);
  }
});