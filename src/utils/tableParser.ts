import { TableState } from '../types';
import { generateId } from './constants';

export const createInitialTableState = (): TableState => ({
  headers: [],
  rows: [],
  currentRow: [],
  currentCell: '',
  isComplete: false,
  hasSeparator: false,
  rawBuffer: ''
});

export const isTableStart = (text: string): boolean => {
  const trimmed = text.trim();
  return trimmed.startsWith('|') && trimmed.length > 2;
};

export const isSeparatorLine = (line: string): boolean => {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) {
    return false;
  }
  const cells = trimmed.slice(1, -1).split('|');
  return cells.every(cell => /^[-:]+$/.test(cell.trim()));
};

export const parseTableChar = (char: string, state: TableState): TableState => {
  const newState = { ...state, rawBuffer: state.rawBuffer + char };

  if (char === '\n') {
    return processNewLine(newState);
  }

  if (char === '|') {
    return processPipe(newState);
  }

  newState.currentCell += char;
  return newState;
};

const processNewLine = (state: TableState): TableState => {
  const newState = { ...state };

  if (newState.currentCell.trim() !== '' || newState.currentRow.length > 0) {
    newState.currentRow.push(newState.currentCell.trim());
    newState.currentCell = '';
  }

  if (newState.currentRow.length > 0) {
    if (isSeparatorLine(state.rawBuffer.trim())) {
      newState.hasSeparator = true;
      newState.currentRow = [];
    } else if (!newState.hasSeparator) {
      newState.headers = [...newState.currentRow];
      newState.currentRow = [];
    } else {
      newState.rows = [...newState.rows, newState.currentRow];
      newState.currentRow = [];
    }
  }

  newState.rawBuffer = '';
  return newState;
};

const processPipe = (state: TableState): TableState => {
  const newState = { ...state };
  
  if (newState.rawBuffer.trim().length > 1 || newState.currentCell !== '') {
    newState.currentRow.push(newState.currentCell.trim());
  }
  newState.currentCell = '';
  
  return newState;
};

export const completeTable = (state: TableState): TableState => {
  const newState = { ...state };

  if (newState.currentCell.trim() !== '') {
    newState.currentRow.push(newState.currentCell.trim());
  }

  if (newState.currentRow.length > 0 && newState.hasSeparator) {
    newState.rows = [...newState.rows, newState.currentRow];
  }

  newState.currentRow = [];
  newState.currentCell = '';
  newState.isComplete = true;

  return newState;
};

export const isTableComplete = (text: string, state: TableState): boolean => {
  if (!state.hasSeparator || state.headers.length === 0) {
    return false;
  }

  const lines = text.trim().split('\n');
  const lastLine = lines[lines.length - 1].trim();

  if (lastLine === '') {
    return true;
  }

  if (!lastLine.startsWith('|') && state.rows.length > 0) {
    return true;
  }

  return false;
};

export const getTableHeaders = (state: TableState): string[] => {
  return state.headers;
};

export const getTableRows = (state: TableState): string[][] => {
  return state.rows;
};

export const getCurrentPartialRow = (state: TableState): string[] | null => {
  if (state.currentRow.length === 0 && state.currentCell === '') {
    return null;
  }
  return [...state.currentRow, state.currentCell];
};

export const generateTableMarkdown = (state: TableState): string => {
  const lines: string[] = [];

  if (state.headers.length > 0) {
    lines.push(`| ${state.headers.join(' | ')} |`);
    lines.push(`| ${state.headers.map(() => '---').join(' | ')} |`);
  }

  for (const row of state.rows) {
    lines.push(`| ${row.join(' | ')} |`);
  }

  const partialRow = getCurrentPartialRow(state);
  if (partialRow && partialRow.length > 0) {
    lines.push(`| ${partialRow.join(' | ')}`);
  }

  return lines.join('\n');
};
