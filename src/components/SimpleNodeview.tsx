
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useState } from 'react';
import { MyCodeBlock } from '../lib/tiptap/MyCodeBlock';

function SimpleNodeview() {
  const [html, setHtml] = useState('');

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      MyCodeBlock,
    ],
    content: '<p>Initial Message</p>',
  });

  const parseHTML = () => {
    editor.commands.setContent(html);
  }

  return (
    <>
      <EditorContent editor={editor} />
      <button
        onClick={() => setHtml(editor.getHTML())}
      >HTMLに変換</button>
      <button
       onClick={parseHTML}
      >HTMLから読み込み</button><br />
      <textarea value={html} onChange={e => setHtml(e.target.value)} />
    </>
  );
}

export default SimpleNodeview;
