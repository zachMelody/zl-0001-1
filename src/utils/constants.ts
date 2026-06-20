export const DEFAULT_STREAM_SPEED = 15; // 每15ms输出一个字符，速度适中便于观察

export const MIN_STREAM_SPEED = 5;
export const MAX_STREAM_SPEED = 100;

export const CHUNK_SIZE = 1; // 每次输出的字符数

export const EXAMPLE_MESSAGES = [
  '介绍一下React',
  '给我一个前端技术对比表格',
  '展示一个复杂的Markdown示例',
  '讲解TypeScript的高级特性'
];

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
