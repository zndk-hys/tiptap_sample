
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

  return (
    <>
      <EditorContent editor={editor} />
      <button
        onClick={() => setHtml(editor.getHTML())}
      >HTMLに変換</button><br />
      <textarea value={html} readOnly />
    </>
  );
}

export default SimpleNodeview;
