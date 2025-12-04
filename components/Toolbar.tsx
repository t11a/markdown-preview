import React from 'react';
import {
  Bold,
  Italic,
  Link,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
} from 'lucide-react';

interface ToolbarProps {
  onInsert: (syntax: string) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ onInsert }) => {
  const tools = [
    { icon: <Heading1 size={18} />, label: 'H1', syntax: '# ' },
    { icon: <Heading2 size={18} />, label: 'H2', syntax: '## ' },
    { icon: <Heading3 size={18} />, label: 'H3', syntax: '### ' },
    { icon: <Bold size={18} />, label: 'Bold', syntax: '**bold**' },
    { icon: <Italic size={18} />, label: 'Italic', syntax: '*italic*' },
    { icon: <Link size={18} />, label: 'Link', syntax: '[link](url)' },
    { icon: <List size={18} />, label: 'List', syntax: '- ' },
    { icon: <ListOrdered size={18} />, label: 'Ordered List', syntax: '1. ' },
    { icon: <Quote size={18} />, label: 'Quote', syntax: '> ' },
    { icon: <Code size={18} />, label: 'Code', syntax: '`code`' },
  ];

  return (
    <div className="flex items-center gap-2 p-2 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      {tools.map((tool, index) => (
        <button
          key={index}
          onClick={() => onInsert(tool.syntax)}
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
          title={tool.label}
          type="button"
        >
          {tool.icon}
        </button>
      ))}
    </div>
  );
};
