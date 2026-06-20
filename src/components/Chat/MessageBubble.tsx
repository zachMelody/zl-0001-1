import React from 'react';
import { User, Bot } from 'lucide-react';
import { Message, StreamState } from '../../types';
import StreamMarkdown from '../Markdown/StreamMarkdown';
import { useStreamMarkdown } from '../../hooks/useStreamMarkdown';

interface MessageBubbleProps {
  message: Message;
  streamState?: StreamState;
  isStreaming?: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, streamState, isStreaming }) => {
  const { streamState: internalStreamState, renderContent } = useStreamMarkdown();

  const isUser = message.role === 'user';
  const displayStreamState = streamState || internalStreamState;

  return (
    <div
      className={`flex gap-4 py-6 px-4 animate-fadeIn
                  ${isUser ? 'bg-gray-800/30' : 'bg-transparent'}
                  first:pt-8 last:pb-8`}
    >
      <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center
                        ${isUser 
                          ? 'bg-gradient-to-br from-blue-500 to-blue-600 order-2' 
                          : 'bg-gradient-to-br from-green-500 to-emerald-600 order-1'}`}>
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      <div className={`flex-1 min-w-0 ${isUser ? 'order-1 text-right' : 'order-2'}`}>
        <div className={`flex items-center gap-2 mb-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <span className="text-sm font-medium text-gray-300">
            {isUser ? '你' : 'AI 助手'}
          </span>
          <span className="text-xs text-gray-500">
            {new Date(message.createdAt).toLocaleTimeString('zh-CN', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
        </div>

        <div className={`max-w-none ${isUser ? 'flex justify-end' : ''}`}>
          <div className={`${
            isUser 
              ? 'inline-block bg-blue-600 text-white px-4 py-2.5 rounded-2xl rounded-br-md max-w-[80%]' 
              : 'w-full'
          }`}>
            {isUser ? (
              <p className="text-sm leading-relaxed break-words text-left">
                {message.content}
              </p>
            ) : (
              <div className="text-sm">
                <StreamMarkdown
                  content={streamState ? message.content : renderContent}
                  streamState={displayStreamState}
                  isStreaming={isStreaming || false}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
