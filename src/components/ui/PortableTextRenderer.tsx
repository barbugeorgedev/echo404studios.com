"use client";
import React from 'react';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';

interface PortableTextRendererProps {
  content: PortableTextBlock[];
  className?: string;
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-warmGray text-base md:text-lg leading-relaxed mb-4 last:mb-0">
        {children}
      </p>
    ),
    h1: ({ children }) => (
      <h1 className="text-3xl md:text-4xl font-header font-bold text-white mb-4">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl md:text-3xl font-header font-bold text-white mb-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl md:text-2xl font-header font-semibold text-white mb-3">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg md:text-xl font-semibold text-white mb-2">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-electricCyan pl-4 py-2 my-4 italic text-warmGray">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside space-y-2 text-warmGray mb-4">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside space-y-2 text-warmGray mb-4">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="text-warmGray text-base md:text-lg leading-relaxed">
        {children}
      </li>
    ),
    number: ({ children }) => (
      <li className="text-warmGray text-base md:text-lg leading-relaxed">
        {children}
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-white">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic">{children}</em>
    ),
    code: ({ children }) => (
      <code className="bg-surface px-2 py-1 rounded text-electricCyan font-mono text-sm">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined;
      const rel = target === '_blank' ? 'noopener noreferrer' : undefined;
      return (
        <a
          href={value?.href}
          target={target}
          rel={rel}
          className="text-electricCyan hover:text-neonPink underline transition-colors duration-200"
        >
          {children}
        </a>
      );
    },
  },
};

export const PortableTextRenderer: React.FC<PortableTextRendererProps> = ({
  content,
  className = "",
}) => {
  if (!content || !Array.isArray(content) || content.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <PortableText value={content} components={components} />
    </div>
  );
};

export default PortableTextRenderer;

