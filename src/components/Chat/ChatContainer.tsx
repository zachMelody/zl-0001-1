import React, { useCallback, useRef } from 'react';
import { useChatStore } from '../../store/useChatStore';
import { mockSSE } from '../../services/mockSSE';
import { getMockResponse } from '../../mock/data';
import { useStreamMarkdown } from '../../hooks/useStreamMarkdown';
import Header from '../UI/Header';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

const ChatContainer: React.FC = () => {
  const {
    messages,
    streamSpeed,
    isLoading,
    addMessage,
    updateMessage,
    clearMessages,
    setStreamSpeed,
    setLoading
  } = useChatStore();

  const {
    streamState,
    handleChunk,
    startStreaming,
    stopStreaming,
    reset: resetStream
  } = useStreamMarkdown();

  const streamingMessageIdRef = useRef<string | null>(null);

  const handleSendMessage = useCallback(async (content: string) => {
    if (isLoading) return;

    resetStream();
    setLoading(true);

    const userMessage = addMessage({
      role: 'user',
      content
    });

    const assistantMessage = addMessage({
      role: 'assistant',
      content: '',
      isStreaming: true
    });

    streamingMessageIdRef.current = assistantMessage.id;
    startStreaming();

    const mockResponse = getMockResponse(content);
    mockSSE.setSpeed(streamSpeed);

    let accumulatedContent = '';

    try {
      await mockSSE.stream(
        mockResponse,
        (chunk) => {
          accumulatedContent += chunk;
          handleChunk(chunk);
          updateMessage(assistantMessage.id, accumulatedContent, true);
        },
        () => {
          stopStreaming();
          updateMessage(assistantMessage.id, accumulatedContent, false);
          setLoading(false);
          streamingMessageIdRef.current = null;
        }
      );
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error('Streaming error:', error);
      }
      stopStreaming();
      updateMessage(assistantMessage.id, accumulatedContent, false);
      setLoading(false);
      streamingMessageIdRef.current = null;
    }
  }, [isLoading, streamSpeed, addMessage, updateMessage, setLoading, handleChunk, startStreaming, stopStreaming, resetStream]);

  const handleClearMessages = useCallback(() => {
    mockSSE.abort();
    clearMessages();
    resetStream();
    setLoading(false);
    streamingMessageIdRef.current = null;
  }, [clearMessages, resetStream, setLoading]);

  const handleSpeedChange = useCallback((speed: number) => {
    setStreamSpeed(speed);
    mockSSE.setSpeed(speed);
  }, [setStreamSpeed]);

  return (
    <div className="flex flex-col h-screen bg-gray-900">
      <Header
        streamSpeed={streamSpeed}
        onSpeedChange={handleSpeedChange}
        onClear={handleClearMessages}
        isStreaming={isLoading}
      />
      <MessageList
        messages={messages}
        currentStreamState={streamState}
        isStreaming={isLoading}
        streamingMessageId={streamingMessageIdRef.current}
      />
      <ChatInput
        onSend={handleSendMessage}
        disabled={isLoading}
      />
    </div>
  );
};

export default ChatContainer;
