import { useState, useCallback, useEffect, useRef } from 'react';
import { StreamState } from '../types';
import {
  createInitialStreamState,
  parseIncremental,
  finalizeParsing,
  getRenderableContent
} from '../utils/markdownParser';

export const useStreamMarkdown = () => {
  const [streamState, setStreamState] = useState<StreamState>(createInitialStreamState());
  const [renderContent, setRenderContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const bufferRef = useRef('');

  const handleChunk = useCallback((chunk: string) => {
    bufferRef.current += chunk;
    
    setStreamState((prev) => {
      const newState = parseIncremental(prev, chunk);
      const content = getRenderableContent(newState);
      setRenderContent(content);
      return newState;
    });
  }, []);

  const startStreaming = useCallback(() => {
    setStreamState(createInitialStreamState());
    setRenderContent('');
    bufferRef.current = '';
    setIsStreaming(true);
  }, []);

  const stopStreaming = useCallback(() => {
    setStreamState((prev) => {
      const newState = finalizeParsing(prev);
      const content = getRenderableContent(newState);
      setRenderContent(content);
      return newState;
    });
    setIsStreaming(false);
    bufferRef.current = '';
  }, []);

  const reset = useCallback(() => {
    setStreamState(createInitialStreamState());
    setRenderContent('');
    setIsStreaming(false);
    bufferRef.current = '';
  }, []);

  return {
    streamState,
    renderContent,
    isStreaming,
    handleChunk,
    startStreaming,
    stopStreaming,
    reset
  };
};
