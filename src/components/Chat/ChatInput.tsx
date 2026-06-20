import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { EXAMPLE_MESSAGES } from '../../utils/constants';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleExampleClick = (example: string) => {
    if (!disabled) {
      onSend(example);
    }
  };

  return (
    <div className="border-t border-gray-700/50 bg-gray-900/80 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {EXAMPLE_MESSAGES.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              disabled={disabled}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700
                         text-xs text-gray-300 hover:text-white rounded-full
                         transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                         border border-gray-700 hover:border-gray-600"
            >
              <Sparkles className="w-3 h-3 text-yellow-400" />
              {example}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-end gap-2 bg-gray-800 rounded-2xl border border-gray-700 
                          focus-within:border-green-500/50 focus-within:ring-2 focus-within:ring-green-500/20
                          transition-all">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入消息，体验流式 Markdown 渲染..."
              disabled={disabled}
              rows={1}
              className="flex-1 bg-transparent px-4 py-3 text-sm text-gray-100 
                         placeholder-gray-500 resize-none outline-none
                         disabled:opacity-50 disabled:cursor-not-allowed
                         min-h-[44px] max-h-[120px]"
            />
            <button
              type="submit"
              disabled={disabled || !input.trim()}
              className="m-2 p-2.5 bg-green-600 hover:bg-green-500 
                         text-white rounded-xl transition-all
                         disabled:opacity-50 disabled:cursor-not-allowed
                         disabled:hover:bg-green-600
                         shadow-lg shadow-green-500/20
                         hover:shadow-green-500/30"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-gray-500">
            按 Enter 发送，Shift + Enter 换行
          </p>
        </form>
      </div>
    </div>
  );
};

export default ChatInput;
