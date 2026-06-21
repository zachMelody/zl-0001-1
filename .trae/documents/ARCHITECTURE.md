## 1. 架构设计

本项目为纯前端应用，采用 React 组件化架构，核心是实现流式 Markdown 渲染。整体分为数据层、状态管理层、组件层和工具层。

```mermaid
graph TD
    A["用户交互层 (App.tsx)"] --> B["状态管理层 (Zustand)"]
    B --> C["流式数据服务层 (Mock SSE Service)"]
    C --> D["增量 Markdown 解析器"]
    D --> E["流式渲染组件"]
    E --> F["普通 Markdown 渲染"]
    E --> G["表格流式渲染"]
    H["工具函数层"] --> D
    H --> E
```

## 2. 技术描述

* **前端框架**：React 18 + TypeScript 5 + Vite 5

* **样式方案**：Tailwind CSS 3

* **状态管理**：Zustand

* **Markdown 解析**：自定义增量解析器 + react-markdown（备选）

* **代码高亮**：react-syntax-highlighter

* **图标库**：lucide-react

* **数据模拟**：自定义 SSE Mock 服务，支持速度控制

* **初始化工具**：vite-init

## 3. 目录结构

```
src/
├── components/
│   ├── Chat/
│   │   ├── ChatContainer.tsx      # 聊天容器
│   │   ├── MessageList.tsx        # 消息列表
│   │   ├── MessageBubble.tsx      # 消息气泡
│   │   └── ChatInput.tsx          # 输入框组件
│   ├── Markdown/
│   │   ├── StreamMarkdown.tsx     # 流式 Markdown 渲染核心
│   │   ├── StreamTable.tsx        # 流式表格渲染
│   │   └── CodeBlock.tsx          # 代码块组件
│   ├── UI/
│   │   ├── Header.tsx             # 顶部导航
│   │   ├── SpeedControl.tsx       # 速度控制滑块
│   │   └── TypingIndicator.tsx    # 打字指示器
│   └── App.tsx                    # 根组件
├── hooks/
│   ├── useStreamMarkdown.ts       # 流式渲染 Hook
│   └── useMockSSE.ts              # Mock SSE Hook
├── store/
│   └── useChatStore.ts            # 聊天状态管理
├── services/
│   └── mockSSE.ts                 # Mock SSE 服务
├── utils/
│   ├── markdownParser.ts          # Markdown 增量解析器
│   ├── tableParser.ts             # 表格增量解析器
│   └── constants.ts               # 常量配置
├── types/
│   └── index.ts                   # 类型定义
├── mock/
│   └── data.ts                    # Mock 数据
├── main.tsx                       # 入口文件
└── index.css                      # 全局样式
```

## 4. 路由定义

| 路由 | 用途           |
| -- | ------------ |
| /  | 主页面，包含完整聊天界面 |

## 5. 核心数据结构

### 5.1 消息类型定义

```typescript
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
  createdAt: number;
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  streamSpeed: number; // 字符/毫秒
  addMessage: (message: Omit<Message, 'id' | 'createdAt'>) => void;
  updateMessage: (id: string, content: string, isStreaming?: boolean) => void;
  clearMessages: () => void;
  setStreamSpeed: (speed: number) => void;
}
```

### 5.2 流式渲染状态

```typescript
interface StreamState {
  rawText: string;           // 已接收的原始文本
  parsedNodes: ParsedNode[]; // 已解析的节点
  isParsing: boolean;
  currentTable: TableState | null; // 正在解析的表格状态
}

interface ParsedNode {
  type: 'text' | 'heading' | 'list' | 'code' | 'table' | 'paragraph' | 'bold' | 'italic';
  content: any;
  id: string;
}

interface TableState {
  headers: string[];
  rows: string[][];
  currentRow: string[];
  currentCell: string;
  isComplete: boolean;
  hasSeparator: boolean;
}
```

## 6. 核心功能实现方案

### 6.1 SSE Mock 服务实现

```typescript
class MockSSEService {
  private speed: number = 10; // 每10ms输出一个字符
  private abortController: AbortController | null = null;
  
  async stream(content: string, onChunk: (chunk: string) => void, onComplete: () => void): Promise<void> {
    const chunks = this.splitContent(content);
    for (const chunk of chunks) {
      if (this.abortController?.signal.aborted) break;
      await this.delay(this.speed);
      onChunk(chunk);
    }
    onComplete();
  }
  
  private splitContent(content: string): string[] {
    // 将内容分割成小块，表格部分按行分割
    const lines = content.split('\n');
    const chunks: string[] = [];
    for (const line of lines) {
      if (line.startsWith('|') && line.endsWith('|')) {
        // 表格行逐字符输出
        for (const char of line) {
          chunks.push(char);
        }
        chunks.push('\n');
      } else {
        chunks.push(line + '\n');
      }
    }
    return chunks;
  }
  
  setSpeed(speed: number): void {
    this.speed = speed;
  }
  
  abort(): void {
    this.abortController?.abort();
  }
}
```

### 6.2 增量 Markdown 解析器

核心思想：维护解析状态机，逐字符处理输入，识别 Markdown 语法结构，支持不完整内容的解析。

```typescript
class IncrementalMarkdownParser {
  private state: ParserState;
  
  parseChunk(chunk: string): ParsedNode[] {
    // 逐字符解析，更新状态，返回新增的节点
  }
  
  parseTableChar(char: string): TableUpdate | null {
    // 专门处理表格字符，支持逐单元格渲染
  }
}
```

### 6.3 流式表格渲染

实现关键点：

1. 识别表格开始（表头行）
2. 识别分隔线行（`|---|---|`）
3. 逐行解析数据行
4. 每解析完一行就更新渲染
5. 支持不完整行的占位显示

## 7. Mock 数据设计

准备多组包含不同 Markdown 元素的示例数据，重点包含复杂表格：

```typescript
const MOCK_RESPONSES = [
  {
    trigger: '介绍一下React',
    content: `# React 简介

React 是一个用于构建用户界面的 JavaScript 库。

## 核心特性

- **声明式设计**：采用声明范式，轻松描述应用状态
- **组件化**：通过组件构建复杂 UI
- **高效**：虚拟 DOM 实现高效更新

## 常用 Hooks

| Hook 名称 | 用途 | 示例 |
|-----------|------|------|
| useState | 状态管理 | const [count, setCount] = useState(0) |
| useEffect | 副作用处理 | useEffect(() => { fetchData() }, []) |
| useContext | 上下文访问 | const theme = useContext(ThemeContext) |
| useMemo | 计算缓存 | const result = useMemo(() => calc(a, b), [a, b]) |
| useCallback | 函数缓存 | const handler = useCallback(() => {}, []) |

\`\`\`javascript
function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
}
\`\`\`

希望这个介绍对你有帮助！`
  },
  // 更多示例...
];
```

## 8. 性能优化策略

1. **虚拟列表**：对于长消息列表，使用虚拟滚动
2. **组件拆分**：将 Markdown 渲染拆分为细粒度组件，避免不必要的重渲染
3. **useMemo/useCallback**：合理使用缓存，减少重计算
4. **防抖处理**：输入框防抖，避免频繁状态更新
5. **流式解析**：增量解析，避免全量重新解析

## 9. 开发和构建脚本

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx",
    "typecheck": "tsc --noEmit"
  }
}
```

