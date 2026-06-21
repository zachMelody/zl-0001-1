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

export const isTableRow = (line: string): boolean => {
  const trimmed = line.trim();
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length > 2;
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

  const lineContent = state.rawBuffer.trim();
  const lineIsTableRow = isTableRow(lineContent);

  if (lineIsTableRow || newState.currentRow.length > 0 || newState.currentCell.trim() !== '') {
    if (newState.currentCell.trim() !== '' || newState.currentRow.length > 0) {
      newState.currentRow.push(newState.currentCell.trim());
      newState.currentCell = '';
    }
  }

  if (newState.currentRow.length > 0) {
    if (isSeparatorLine(lineContent)) {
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

export const canTableEnd = (state: TableState): boolean => {
  return state.hasSeparator && state.headers.length > 0 && state.rows.length > 0;
};

export const isLineNonTable = (line: string): boolean => {
  const trimmed = line.trim();
  if (trimmed === '') return false;
  return !trimmed.startsWith('|');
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

export const getCurrentLineText = (state: TableState): string => {
  return state.rawBuffer;
};

export const hasPartialRow = (state: TableState): boolean => {
  return state.currentRow.length > 0 || state.currentCell !== '';
};
