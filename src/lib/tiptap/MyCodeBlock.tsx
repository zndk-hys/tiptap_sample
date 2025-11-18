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
        parseHTML(element) {
          return element.getAttribute('data-filename');
        }
      },
      language: {
        ...languageOptions,
        parseHTML(element) {
          const pre = element.querySelector('pre');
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
          <div className="richeditorv2-codeblock" data-filename={node.attrs.filename}>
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
    return [
      {
        ...options,
        tag: 'div.richeditorv2-codeblock',
      },
    ]
  },

  renderHTML(options) {
    const children = this.parent?.(options);
    const { HTMLAttributes } = options;

    return [
      'div',
      {
        ...HTMLAttributes,
        'class': 'richeditorv2-codeblock',
        'data-filename': options.node.attrs.filename,
      },
      children
    ];
  }
});