import Paragraph from "@tiptap/extension-paragraph";

export const MyParagraph = Paragraph.extend({
  addAttributes() {
    return {
      shape: {
        default: "★",
      }
    }
  },

  addNodeView() {
    return ({editor, node, getPos}) => {
      const dom = document.createElement('p');
      dom.setAttribute('shape', node.attrs.shape);

      const content = document.createElement('span');

      const selectHtml = `
        <option value="★">★</option>
        <option value="●">●</option>
        <option value="■">■</option>
      `;
      const select = document.createElement('select');
      select.innerHTML = selectHtml;
      select.value = node.attrs.shape;

      select.addEventListener('change', (e) => {
        const value = (e.target as HTMLSelectElement).value;
        const pos = getPos();
        if (pos === undefined) return;
        
        const transaction = editor.view.state.tr.setNodeAttribute(
          pos,
          'shape',
          value,
        );

        editor.view.dispatch(transaction);
      });

      dom.append(node.attrs.shape, content, select);

      return {
        dom,
        contentDOM: content,
      };
    }
  },

  renderHTML({node, HTMLAttributes}) {
    return ['p', HTMLAttributes, ['span', node.attrs.shape], ['span', 0]];
  }
});