import React from 'react';
import { Trash2, Github } from 'lucide-react';
import SpeedControl from './SpeedControl';

interface HeaderProps {
  streamSpeed: number;
  onSpeedChange: (speed: number) => void;
  onClear: () => void;
  isStreaming: boolean;
}

const Header: React.FC<HeaderProps> = ({ streamSpeed, onSpeedChange, onClear, isStreaming }) => {
  return (
    <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700/50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <div>
            <h1 className="text-base font-semibold text-white">Markdown 流式渲染</h1>
            <p className="text-xs text-gray-400">SSE Stream Demo</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <SpeedControl
            speed={streamSpeed}
            onSpeedChange={onSpeedChange}
            disabled={isStreaming}
          />
          
          <button
            onClick={onClear}
            disabled={isStreaming}
            className="flex items-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 
                       text-gray-300 hover:text-white rounded-lg text-sm font-medium
                       transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                       border border-gray-700 hover:border-gray-600"
            title="清空对话"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">清空</span>
          </button>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg
                       transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
