
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useState } from 'react';

function HtmlEditor() {
  const [html, setHtml] = useState('');
  const editor = useEditor({
    extensions: [StarterKit],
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

export default HtmlEditor;
