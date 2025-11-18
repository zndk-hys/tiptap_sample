import CodeBlock from "@tiptap/extension-code-block";
import { NodeViewContent, NodeViewWrapper, ReactNodeViewRenderer } from "@tiptap/react";

export const MyCodeBlock = CodeBlock.extend({
  addAttributes() {
    const attributes = this.parent?.();

    return {
      ...attributes,
      filename: {
        default: null,
        rendered: false,
      }
    }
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

  renderHTML(options) {
    const children = this.parent?.(options);
    const { HTMLAttributes } = options;

    return [
      'div',
      {
        ...HTMLAttributes,
        'data-filename': options.node.attrs.filename,
      },
      children
    ];
  }
});