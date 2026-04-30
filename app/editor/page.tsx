'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

const RichEditor = dynamic(
  () => import('../component/ckeditor'),
  {
    ssr: false,
  }
);

export default function EditorPage() {
  const [content, setContent] = useState('');

  console.log(content);


  return (
    <div
      style={{
        maxWidth: '600px',
        margin: '40px auto',
      }}
    >
      <h2>Rich Editor</h2>

      <RichEditor
        value={content}
        onChange={setContent}
      />

      {/* <h3>Preview</h3>

      <div
        dangerouslySetInnerHTML={{
          __html: content,
        }}
      /> */}
    </div>
  );
}