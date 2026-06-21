import React, { useMemo, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { StreamState } from '../../types';
import StreamTable from './StreamTable';
import CodeBlock from './CodeBlock';
import TypingIndicator from '../UI/TypingIndicator';
import {
  getCompletedContent,
  hasStreamingTable,
  getStreamingTable,
  getIncompleteContent
} from '../../utils/markdownParser';

interface StreamMarkdownProps {
  content: string;
  streamState: StreamState;
  isStreaming: boolean;
}

const StreamMarkdown: React.FC<StreamMarkdownProps> = ({ content, streamState, isStreaming }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  const { completedContent, streamingTable, incompleteContent, hasTable } = useMemo(() => {
    if (!isStreaming) {
      return {
        completedContent: content,
        streamingTable: null,
        incompleteContent: '',
        hasTable: false
      };
    }

    const completed = getCompletedContent(streamState);
    const hasTable = hasStreamingTable(streamState);
    const table = hasTable ? getStreamingTable(streamState) : null;
    const incomplete = getIncompleteContent(streamState);

    return {
      completedContent: completed,
      streamingTable: table,
      incompleteContent: incomplete,
      hasTable
    };
  }, [content, streamState, isStreaming]);

  const markdownComponents = useMemo(() => ({
    code({ inline, className, children, ...props }: any) {
      const match = /language-(\w+)/.exec(className || '');
      if (!inline && match) {
        return (
          <CodeBlock
            language={match[1]}
            value={String(children).replace(/\n$/, '')}
            {...props}
          />
        );
      }
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
    table({ children }: any) {
      return (
        <div className="my-4 overflow-x-auto rounded-lg border border-gray-700">
          <table className="w-full text-sm text-left">
            {children}
          </table>
        </div>
      );
    },
    thead({ children }: any) {
      return <thead className="bg-gray-800 text-gray-300">{children}</thead>;
    },
    th({ children }: any) {
      return (
        <th className="px-4 py-3 font-medium border-b border-gray-700">
          {children}
        </th>
      );
    },
    td({ children }: any) {
      return (
        <td className="px-4 py-3 text-gray-300 border-b border-gray-700/50">
          {children}
        </td>
      );
    },
    tr({ children }: any) {
      return (
        <tr className="odd:bg-gray-900/50 even:bg-gray-850/30 hover:bg-gray-800/50 transition-colors">
          {children}
        </tr>
      );
    },
    p({ children }: any) {
      return <p className="my-3 text-gray-200 leading-relaxed">{children}</p>;
    },
    h1({ children }: any) {
      return (
        <h1 className="text-2xl font-bold text-white mt-6 mb-4 pb-2 border-b border-gray-700">
          {children}
        </h1>
      );
    },
    h2({ children }: any) {
      return (
        <h2 className="text-xl font-bold text-white mt-5 mb-3">
          {children}
        </h2>
      );
    },
    h3({ children }: any) {
      return (
        <h3 className="text-lg font-semibold text-white mt-4 mb-2">
          {children}
        </h3>
      );
    },
    ul({ children }: any) {
      return <ul className="my-3 ml-6 space-y-1.5 list-disc text-gray-200">{children}</ul>;
    },
    ol({ children }: any) {
      return <ol className="my-3 ml-6 space-y-1.5 list-decimal text-gray-200">{children}</ol>;
    },
    li({ children }: any) {
      return <li className="leading-relaxed">{children}</li>;
    },
    blockquote({ children }: any) {
      return (
        <blockquote className="my-4 pl-4 border-l-4 border-green-500/60 text-gray-400 italic">
          {children}
        </blockquote>
      );
    },
    strong({ children }: any) {
      return <strong className="font-semibold text-white">{children}</strong>;
    },
    em({ children }: any) {
      return <em className="italic text-gray-300">{children}</em>;
    },
    a({ href, children }: any) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-400 hover:text-green-300 underline underline-offset-2 transition-colors"
        >
          {children}
        </a>
      );
    },
    hr() {
      return <hr className="my-6 border-gray-700" />;
    }
  }), []);

  if (!content && !isStreaming) {
    return null;
  }

  return (
    <div className="markdown-content">
      {completedContent && completedContent.trim() && (
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={markdownComponents}
        >
          {completedContent}
        </ReactMarkdown>
      )}

      {streamingTable && (
        <StreamTable
          tableState={streamingTable}
          isStreaming={isStreaming}
        />
      )}

      {isStreaming && incompleteContent && !hasTable && (
        <div className="text-gray-300">
          {incompleteContent}
          <span className="inline-block w-1.5 h-4 ml-0.5 bg-green-500 rounded-sm animate-pulse align-middle" />
        </div>
      )}

      {isStreaming && (
        <div ref={bottomRef} className="mt-2">
          <TypingIndicator />
        </div>
      )}

      {!isStreaming && <div ref={bottomRef} />}
    </div>
  );
};

export default StreamMarkdown;
