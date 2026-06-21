import React, { useRef, useEffect } from 'react';
import { Message, StreamState } from '../../types';
import MessageBubble from './MessageBubble';

interface MessageListProps {
  messages: Message[];
  currentStreamState?: StreamState;
  isStreaming: boolean;
  streamingMessageId?: string | null;
}

const MessageList: React.FC<MessageListProps> = ({ 
  messages, 
  currentStreamState, 
  isStreaming,
  streamingMessageId 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isStreaming || !lastMessageRef.current) return;
    
    const rafId = requestAnimationFrame(() => {
      if (lastMessageRef.current) {
        lastMessageRef.current.scrollIntoView({ behavior: 'auto', block: 'end' });
      }
    });
    
    return () => cancelAnimationFrame(rafId);
  }, [messages, currentStreamState, isStreaming]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Markdown 流式渲染演示</h2>
          <p className="text-gray-400 mb-6">
            体验 SSE 流式渲染 Markdown 的效果，支持标题、列表、代码块、表格等各种语法。
            重点展示表格的流式渲染能力，无需等待完整数据即可看到渲染效果。
          </p>
          <div className="space-y-3 text-left">
            <div className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
              <div className="w-6 h-6 bg-green-500/20 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-green-400 text-xs">1</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-200">选择示例或输入内容</p>
                <p className="text-xs text-gray-500 mt-0.5">点击下方示例按钮快速体验</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
              <div className="w-6 h-6 bg-green-500/20 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-green-400 text-xs">2</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-200">观察流式渲染效果</p>
                <p className="text-xs text-gray-500 mt-0.5">表格会逐行渲染，无需等待完成</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
              <div className="w-6 h-6 bg-green-500/20 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-green-400 text-xs">3</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-200">调节速度滑块</p>
                <p className="text-xs text-gray-500 mt-0.5">不同速度下体验渲染效果差异</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="flex-1 overflow-y-auto scroll-smooth"
    >
      <div className="max-w-4xl mx-auto">
        {messages.map((message, index) => {
          const isLast = index === messages.length - 1;
          const isStreamingMessage = isLast && message.role === 'assistant' && isStreaming && streamingMessageId === message.id;
          
          return (
            <div 
              key={message.id}
              ref={isLast ? lastMessageRef : null}
            >
              <MessageBubble
                message={message}
                streamState={isStreamingMessage ? currentStreamState : undefined}
                isStreaming={isStreamingMessage}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MessageList;
