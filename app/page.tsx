'use client';

import React, { useState } from 'react';
import { Editor } from '@/components/Editor';
import { Preview } from '@/components/Preview';
import { Toolbar } from '@/components/Toolbar';

export default function Home() {
  const [markdown, setMarkdown] = useState<string>(
    '# Hello Markdown\n\nStart typing to see the preview...'
  );

  const handleInsert = (syntax: string) => {
    // Simple insertion at the end for now, or we could try to insert at cursor position if we had a ref
    // For MVP, appending or just setting it is fine, but let's try to be a bit smarter if possible.
    // Since Editor is a controlled component, we just update the state.
    // To insert at cursor, we'd need to pass a ref to the textarea, but let's keep it simple for now.
    setMarkdown((prev) => prev + syntax);
  };

  return (
    <main className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <header className="p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          Markdown Preview
        </h1>
      </header>

      <div className="flex-1 flex flex-col overflow-hidden">
        <Toolbar onInsert={handleInsert} />

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          <div className="w-full md:w-1/2 h-1/2 md:h-full border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-800 flex flex-col">
            <Editor value={markdown} onChange={setMarkdown} />
          </div>
          <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col bg-gray-50 dark:bg-gray-800">
            <Preview markdown={markdown} />
          </div>
        </div>
      </div>
    </main>
  );
}
