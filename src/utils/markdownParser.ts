import { StreamState, ParsedNode, TableState } from '../types';
import { generateId } from './constants';
import {
  createInitialTableState,
  parseTableChar,
  isTableStart,
  isTableRow,
  isSeparatorLine,
  completeTable,
  generateTableMarkdown,
  canTableEnd,
  hasPartialRow
} from './tableParser';

export const createInitialStreamState = (): StreamState => ({
  rawText: '',
  parsedNodes: [],
  isParsing: false,
  currentTable: null,
  inCodeBlock: false,
  codeBlockLanguage: '',
  codeBlockBuffer: '',
  inBold: false,
  inItalic: false,
  boldBuffer: '',
  italicBuffer: '',
  currentParagraph: '',
  currentHeading: null,
  currentList: null
});

export const parseIncremental = (state: StreamState, chunk: string): StreamState => {
  let newState = { ...state, rawText: state.rawText + chunk };

  for (const char of chunk) {
    newState = parseChar(newState, char);
  }

  return newState;
};

const parseChar = (state: StreamState, char: string): StreamState => {
  let newState = { ...state };

  if (newState.currentTable && !newState.currentTable.isComplete) {
    const prevRawBuffer = newState.currentTable.rawBuffer;
    
    newState.currentTable = parseTableChar(char, newState.currentTable);

    if (char === '\n') {
      const currentLine = prevRawBuffer + char;
      const trimmedLine = currentLine.trim();
      const lineIsTableRow = isTableRow(trimmedLine);
      
      if (!lineIsTableRow && trimmedLine !== '') {
        if (canTableEnd(newState.currentTable)) {
          const tableContent = generateTableMarkdown(completeTable(newState.currentTable));
          const tableNode: ParsedNode = {
            id: generateId(),
            type: 'table',
            content: tableContent
          };
          newState.parsedNodes = [...newState.parsedNodes, tableNode];
          newState.currentTable = null;
          
          newState.currentParagraph = trimmedLine;
          
          return newState;
        }
      }
      
      if (trimmedLine === '' && canTableEnd(newState.currentTable)) {
        const tableContent = generateTableMarkdown(completeTable(newState.currentTable));
        const tableNode: ParsedNode = {
          id: generateId(),
          type: 'table',
          content: tableContent
        };
        newState.parsedNodes = [...newState.parsedNodes, tableNode];
        newState.currentTable = null;
        
        return newState;
      }
    }

    return newState;
  }

  if (newState.currentTable?.isComplete) {
    newState.currentTable = null;
  }

  if (newState.inCodeBlock) {
    newState.codeBlockBuffer += char;

    if (char === '`' && newState.codeBlockBuffer.endsWith('```')) {
      const codeContent = newState.codeBlockBuffer.slice(0, -3);
      const codeNode: ParsedNode = {
        id: generateId(),
        type: 'code',
        content: codeContent.trim(),
        language: newState.codeBlockLanguage || 'text'
      };
      newState.parsedNodes = [...newState.parsedNodes, codeNode];
      newState.inCodeBlock = false;
      newState.codeBlockBuffer = '';
      newState.codeBlockLanguage = '';
    }

    return newState;
  }

  if (char === '`') {
    const lastThree = newState.rawText.slice(-3) + char;
    if (lastThree === '```') {
      newState.inCodeBlock = true;
      newState.codeBlockBuffer = '';

      if (newState.currentParagraph) {
        const paraNode: ParsedNode = {
          id: generateId(),
          type: 'paragraph',
          content: newState.currentParagraph.trim()
        };
        newState.parsedNodes = [...newState.parsedNodes, paraNode];
        newState.currentParagraph = '';
      }

      return newState;
    }
  }

  if (char === '#' && !newState.currentHeading && (newState.rawText.endsWith('\n') || newState.rawText === '')) {
    newState.currentHeading = { level: 1, text: '' };
    return newState;
  }

  if (newState.currentHeading) {
    if (char === '#' && newState.currentHeading.text === '') {
      newState.currentHeading.level++;
      return newState;
    }
    if (char === ' ' && newState.currentHeading.text === '') {
      return newState;
    }
    if (char === '\n') {
      const headingNode: ParsedNode = {
        id: generateId(),
        type: 'heading',
        content: newState.currentHeading.text.trim(),
        level: newState.currentHeading.level
      };
      newState.parsedNodes = [...newState.parsedNodes, headingNode];
      newState.currentHeading = null;
      return newState;
    }
    newState.currentHeading.text += char;
    return newState;
  }

  if (char === '\n') {
    if (newState.currentParagraph) {
      const trimmedPara = newState.currentParagraph.trim();
      
      if (isTableStart(trimmedPara)) {
        newState.currentTable = createInitialTableState();
        for (const c of newState.currentParagraph + '\n') {
          newState.currentTable = parseTableChar(c, newState.currentTable);
        }
        newState.currentParagraph = '';
        return newState;
      }

      if (/^[-*+]\s/.test(trimmedPara) || /^\d+\.\s/.test(trimmedPara)) {
        if (!newState.currentList) {
          newState.currentList = { items: [], ordered: /^\d+\.\s/.test(trimmedPara) };
        }
        const listItem = trimmedPara.replace(/^[-*+]\s/, '').replace(/^\d+\.\s/, '');
        newState.currentList.items = [...newState.currentList.items, listItem];
        newState.currentParagraph = '';
        return newState;
      }

      if (newState.currentList) {
        const listNode: ParsedNode = {
          id: generateId(),
          type: 'list',
          content: {
            items: newState.currentList.items,
            ordered: newState.currentList.ordered
          }
        };
        newState.parsedNodes = [...newState.parsedNodes, listNode];
        newState.currentList = null;
      }

      const paraNode: ParsedNode = {
        id: generateId(),
        type: 'paragraph',
        content: trimmedPara
      };
      newState.parsedNodes = [...newState.parsedNodes, paraNode];
      newState.currentParagraph = '';
    } else if (newState.currentList) {
      const listNode: ParsedNode = {
        id: generateId(),
        type: 'list',
        content: {
          items: newState.currentList.items,
          ordered: newState.currentList.ordered
        }
      };
      newState.parsedNodes = [...newState.parsedNodes, listNode];
      newState.currentList = null;
    }

    return newState;
  }

  if (char === '*' || char === '_') {
    const prevChar = state.rawText.slice(-1);
    
    if (!newState.inBold && (char === '*' && prevChar === '*')) {
      newState.inBold = true;
      newState.boldBuffer = '';
      newState.currentParagraph = newState.currentParagraph.slice(0, -1);
      return newState;
    }
    
    if (newState.inBold && (char === '*' && prevChar === '*')) {
      newState.inBold = false;
      const boldNode: ParsedNode = {
        id: generateId(),
        type: 'bold',
        content: newState.boldBuffer
      };
      newState.parsedNodes = [...newState.parsedNodes, boldNode];
      newState.boldBuffer = '';
      return newState;
    }

    if (!newState.inItalic && char === '*' && prevChar !== '*') {
      newState.inItalic = true;
      newState.italicBuffer = '';
      return newState;
    }

    if (newState.inItalic && char === '*' && prevChar !== '*') {
      newState.inItalic = false;
      const italicNode: ParsedNode = {
        id: generateId(),
        type: 'italic',
        content: newState.italicBuffer
      };
      newState.parsedNodes = [...newState.parsedNodes, italicNode];
      newState.italicBuffer = '';
      return newState;
    }
  }

  if (newState.inBold) {
    newState.boldBuffer += char;
    return newState;
  }

  if (newState.inItalic) {
    newState.italicBuffer += char;
    return newState;
  }

  if (newState.inCodeBlock) {
    if (newState.codeBlockLanguage === '' && char !== '\n') {
      newState.codeBlockLanguage += char;
    } else {
      newState.codeBlockBuffer += char;
    }
    return newState;
  }

  newState.currentParagraph += char;
  return newState;
};

export const finalizeParsing = (state: StreamState): StreamState => {
  let newState = { ...state };

  if (newState.currentTable && !newState.currentTable.isComplete) {
    if (canTableEnd(newState.currentTable)) {
      const completedTable = completeTable(newState.currentTable);
      const tableNode: ParsedNode = {
        id: generateId(),
        type: 'table',
        content: generateTableMarkdown(completedTable)
      };
      newState.parsedNodes = [...newState.parsedNodes, tableNode];
    }
    newState.currentTable = null;
  }

  if (newState.currentParagraph) {
    const trimmedPara = newState.currentParagraph.trim();
    if (trimmedPara) {
      const paraNode: ParsedNode = {
        id: generateId(),
        type: 'paragraph',
        content: trimmedPara
      };
      newState.parsedNodes = [...newState.parsedNodes, paraNode];
    }
    newState.currentParagraph = '';
  }

  if (newState.currentList) {
    const listNode: ParsedNode = {
      id: generateId(),
      type: 'list',
      content: {
        items: newState.currentList.items,
        ordered: newState.currentList.ordered
      }
    };
    newState.parsedNodes = [...newState.parsedNodes, listNode];
    newState.currentList = null;
  }

  if (newState.inCodeBlock && newState.codeBlockBuffer) {
    const codeNode: ParsedNode = {
      id: generateId(),
      type: 'code',
      content: newState.codeBlockBuffer.trim(),
      language: newState.codeBlockLanguage || 'text'
    };
    newState.parsedNodes = [...newState.parsedNodes, codeNode];
    newState.inCodeBlock = false;
    newState.codeBlockBuffer = '';
  }

  if (newState.currentHeading) {
    const headingNode: ParsedNode = {
      id: generateId(),
      type: 'heading',
      content: newState.currentHeading.text.trim(),
      level: newState.currentHeading.level
    };
    newState.parsedNodes = [...newState.parsedNodes, headingNode];
    newState.currentHeading = null;
  }

  if (newState.inBold && newState.boldBuffer) {
    const boldNode: ParsedNode = {
      id: generateId(),
      type: 'bold',
      content: newState.boldBuffer
    };
    newState.parsedNodes = [...newState.parsedNodes, boldNode];
    newState.inBold = false;
    newState.boldBuffer = '';
  }

  if (newState.inItalic && newState.italicBuffer) {
    const italicNode: ParsedNode = {
      id: generateId(),
      type: 'italic',
      content: newState.italicBuffer
    };
    newState.parsedNodes = [...newState.parsedNodes, italicNode];
    newState.inItalic = false;
    newState.italicBuffer = '';
  }

  return newState;
};

export const getRenderableContent = (state: StreamState): string => {
  let content = '';

  for (const node of state.parsedNodes) {
    switch (node.type) {
      case 'heading':
        content += `${'#'.repeat(node.level || 1)} ${node.content}\n\n`;
        break;
      case 'paragraph':
        content += `${node.content}\n\n`;
        break;
      case 'code':
        content += `\`\`\`${node.language || ''}\n${node.content}\n\`\`\`\n\n`;
        break;
      case 'table':
        content += `${node.content}\n\n`;
        break;
      case 'list':
        if (node.content.ordered) {
          node.content.items.forEach((item: string, idx: number) => {
            content += `${idx + 1}. ${item}\n`;
          });
        } else {
          node.content.items.forEach((item: string) => {
            content += `- ${item}\n`;
          });
        }
        content += '\n';
        break;
      case 'bold':
        content += `**${node.content}**`;
        break;
      case 'italic':
        content += `*${node.content}*`;
        break;
      default:
        content += node.content;
    }
  }

  if (state.currentTable && !state.currentTable.isComplete) {
    content += generateTableMarkdown(state.currentTable) + '\n';
  }

  if (state.currentParagraph) {
    content += state.currentParagraph;
  }

  if (state.inBold && state.boldBuffer) {
    content += `**${state.boldBuffer}`;
  }

  if (state.inItalic && state.italicBuffer) {
    content += `*${state.italicBuffer}`;
  }

  if (state.inCodeBlock && state.codeBlockBuffer) {
    content += `\`\`\`${state.codeBlockLanguage}\n${state.codeBlockBuffer}`;
  }

  if (state.currentHeading) {
    content += `${'#'.repeat(state.currentHeading.level)} ${state.currentHeading.text}`;
  }

  return content;
};

export const getCompletedContent = (state: StreamState): string => {
  let content = '';

  for (const node of state.parsedNodes) {
    switch (node.type) {
      case 'heading':
        content += `${'#'.repeat(node.level || 1)} ${node.content}\n\n`;
        break;
      case 'paragraph':
        content += `${node.content}\n\n`;
        break;
      case 'code':
        content += `\`\`\`${node.language || ''}\n${node.content}\n\`\`\`\n\n`;
        break;
      case 'table':
        content += `${node.content}\n\n`;
        break;
      case 'list':
        if (node.content.ordered) {
          node.content.items.forEach((item: string, idx: number) => {
            content += `${idx + 1}. ${item}\n`;
          });
        } else {
          node.content.items.forEach((item: string) => {
            content += `- ${item}\n`;
          });
        }
        content += '\n';
        break;
      case 'bold':
        content += `**${node.content}**`;
        break;
      case 'italic':
        content += `*${node.content}*`;
        break;
      default:
        content += node.content;
    }
  }

  return content;
};

export const hasStreamingTable = (state: StreamState): boolean => {
  return !!state.currentTable && !state.currentTable.isComplete;
};

export const getStreamingTable = (state: StreamState): TableState | null => {
  if (state.currentTable && !state.currentTable.isComplete) {
    return state.currentTable;
  }
  return null;
};

export const getIncompleteContent = (state: StreamState): string => {
  let content = '';

  if (state.currentParagraph) {
    content += state.currentParagraph;
  }

  if (state.inBold && state.boldBuffer) {
    content += `**${state.boldBuffer}`;
  }

  if (state.inItalic && state.italicBuffer) {
    content += `*${state.italicBuffer}`;
  }

  if (state.inCodeBlock && state.codeBlockBuffer) {
    content += `\`\`\`${state.codeBlockLanguage}\n${state.codeBlockBuffer}`;
  }

  if (state.currentHeading) {
    content += `${'#'.repeat(state.currentHeading.level)} ${state.currentHeading.text}`;
  }

  return content;
};
