export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
  createdAt: number;
}

export interface TableState {
  headers: string[];
  rows: string[][];
  currentRow: string[];
  currentCell: string;
  isComplete: boolean;
  hasSeparator: boolean;
  rawBuffer: string;
}

export interface ParsedNode {
  type: 'text' | 'heading' | 'list' | 'code' | 'table' | 'paragraph' | 'bold' | 'italic' | 'link';
  content: any;
  id: string;
  level?: number;
  language?: string;
}

export interface StreamState {
  rawText: string;
  parsedNodes: ParsedNode[];
  isParsing: boolean;
  currentTable: TableState | null;
  inCodeBlock: boolean;
  codeBlockLanguage: string;
  codeBlockBuffer: string;
  inBold: boolean;
  inItalic: boolean;
  boldBuffer: string;
  italicBuffer: string;
  currentParagraph: string;
  currentHeading: { level: number; text: string } | null;
  currentList: { items: string[]; ordered: boolean } | null;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  streamSpeed: number;
  addMessage: (message: Omit<Message, 'id' | 'createdAt'>) => Message;
  updateMessage: (id: string, content: string, isStreaming?: boolean) => void;
  clearMessages: () => void;
  setStreamSpeed: (speed: number) => void;
  setLoading: (loading: boolean) => void;
}

export interface MockResponse {
  trigger: string;
  content: string;
}
