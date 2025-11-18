import CodeBlock from "@tiptap/extension-code-block";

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
    return ({editor, node, getPos}) => {
      const dom = document.createElement('div');

      const footer = document.createElement('div');

      const filenameInput = document.createElement('input');
      filenameInput.setAttribute('placeholder', 'filename');
      filenameInput.value = node.attrs.filename;
      filenameInput.addEventListener('change', e => {
        const value = (e.target as HTMLInputElement).value;
        const pos = getPos();
        if (pos === undefined) return;

        const transaction = editor.view.state.tr.setNodeAttribute(
          pos,
          'filename',
          value,
        );

        editor.view.dispatch(transaction);
      });

      const languageInput = document.createElement('input');
      languageInput.setAttribute('placeholder', 'language');
      languageInput.value = node.attrs.language;
      languageInput.addEventListener('change', e => {
        const value = (e.target as HTMLInputElement).value;
        const pos = getPos();
        if (pos === undefined) return;

        const transaction = editor.view.state.tr.setNodeAttribute(
          pos,
          'language',
          value,
        );

        editor.view.dispatch(transaction);
      });

      footer.append(filenameInput, languageInput);

      const wrapper = document.createElement('div');
      if (node.attrs.filename) {
        wrapper.setAttribute('data-filename', node.attrs.filename);
      }
      const pre = document.createElement('pre');
      const code = document.createElement('code');
      code.classList.value = 'language-' + node.attrs.language;

      pre.appendChild(code);
      wrapper.appendChild(pre);
      dom.append(wrapper, footer);

      return {
        dom,
        contentDOM: code,
      };
    }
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