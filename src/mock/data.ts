import { MockResponse } from '../types';

export const MOCK_RESPONSES: MockResponse[] = [
  {
    trigger: '介绍一下React',
    content: `# React 简介

React 是一个用于构建用户界面的 JavaScript 库，由 Facebook 开发和维护。

## 核心特性

- **声明式设计**：采用声明范式，轻松描述应用状态
- **组件化**：通过组件构建复杂 UI，每个组件管理自己的状态
- **高效**：虚拟 DOM 实现高效更新，最小化 DOM 操作
- **单向数据流**：数据从父组件流向子组件，便于调试

## 常用 Hooks

| Hook 名称 | 用途 | 示例 |
|-----------|------|------|
| useState | 状态管理 | const [count, setCount] = useState(0) |
| useEffect | 副作用处理 | useEffect(() => { fetchData() }, []) |
| useContext | 上下文访问 | const theme = useContext(ThemeContext) |
| useMemo | 计算缓存 | const result = useMemo(() => calc(a, b), [a, b]) |
| useCallback | 函数缓存 | const handler = useCallback(() => {}, []) |
| useRef | DOM 引用 | const inputRef = useRef<HTMLInputElement>(null) |
| useReducer | 复杂状态 | const [state, dispatch] = useReducer(reducer, init) |

\`\`\`javascript
function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <div className="counter">
      <p>当前计数: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        增加
      </button>
      <button onClick={() => setCount(c => c - 1)}>
        减少
      </button>
    </div>
  );
}
\`\`\`

## 生态系统

React 拥有庞大的生态系统，包括：

1. **React Router** - 路由管理
2. **Redux / Zustand** - 状态管理
3. **React Query** - 数据获取
4. **Next.js** - 服务端渲染框架
5. **React Native** - 移动端开发

希望这个介绍对你有帮助！`
  },
  {
    trigger: '给我一个前端技术对比表格',
    content: `# 前端技术栈对比分析

下面是主流前端框架和技术栈的详细对比：

## 框架核心对比

| 特性 | React | Vue | Angular | Svelte |
|------|-------|-----|---------|--------|
| 发布年份 | 2013 | 2014 | 2016 | 2016 |
| 开发者 | Meta | 尤雨溪 | Google | Rich Harris |
| 学习曲线 | 中等 | 简单 | 陡峭 | 简单 |
| 虚拟 DOM | 是 | 是 | 是 | 否 |
| 响应式 | 手动 | 自动 | Zone.js | 编译时 |
| 包大小 (KB) | 42 | 33 | 143 | < 5 |
| 运行时性能 | 良好 | 良好 | 良好 | 优秀 |
| TypeScript 支持 | 优秀 | 优秀 | 原生 | 优秀 |

## 状态管理方案对比

| 方案 | 适用场景 | 学习成本 | 包大小 | 特点 |
|------|----------|----------|--------|------|
| Redux Toolkit | 大型应用 | 高 | 15KB | 可预测，DevTools 强大 |
| Zustand | 中小型 | 低 | 1KB | 简洁，Hooks 风格 |
| Pinia | Vue 生态 | 低 | 2KB | Vue 官方推荐 |
| MobX | 复杂交互 | 中 | 15KB | 响应式，面向对象 |
| Jotai | 原子化 | 中 | 3KB | React 风格，细粒度 |
| Recoil | Facebook 系 | 中 | 20KB | 实验性，Selector |

## 构建工具对比

| 工具 | 启动速度 | 热更新 | 生产构建 | 生态 | 适合场景 |
|------|----------|--------|----------|------|----------|
| Vite | 极快 | 快 | 快 | 丰富 | 新项目首选 |
| Webpack | 慢 | 中 | 优秀 | 庞大 | 复杂配置需求 |
| esbuild | 极快 | 快 | 极快 | 发展中 | 追求极致性能 |
| Rollup | 中 | - | 优秀 | 丰富 | 库打包 |
| Turbopack | 极快 | 快 | 快 | 发展中 | Next.js 生态 |

## 推荐选型建议

- **企业级大型应用**：React + TypeScript + Redux Toolkit + Vite
- **快速原型/中小型项目**：Vue 3 + TypeScript + Pinia + Vite
- **追求极致性能**：Svelte + SvelteKit
- **全栈项目**：Next.js (React) 或 Nuxt.js (Vue)

以上数据仅供参考，实际选型应根据团队熟悉度和项目需求综合考虑。`
  },
  {
    trigger: '展示一个复杂的Markdown示例',
    content: `# 复杂 Markdown 示例展示

这篇文档展示了各种 Markdown 语法的渲染效果。

## 文本格式

### 行内样式

- **粗体文本** - 使用两个星号
- *斜体文本* - 使用一个星号
- ***粗斜体文本*** - 使用三个星号
- ~~删除线~~ - 使用两个波浪号
- \`行内代码\` - 使用反引号
- [链接文字](https://example.com) - 链接语法

### 引用块

> 这是一段引用文本。
> Markdown 引用可以用来突出重要内容。
> 
> > 这是嵌套引用。

## 列表

### 无序列表

- 第一项
  - 嵌套项 1.1
  - 嵌套项 1.2
- 第二项
- 第三项

### 有序列表

1. 第一步：准备材料
   1. 准备 HTML 文件
   2. 准备 CSS 样式
   3. 准备 JavaScript 代码
2. 第二步：编写代码
3. 第三步：测试运行
4. 第四步：部署上线

### 任务列表

- [x] 完成项目架构设计
- [x] 实现核心功能
- [ ] 编写单元测试
- [ ] 进行代码审查
- [ ] 部署到生产环境

## 代码块

### JavaScript 示例

\`\`\`javascript
// 一个复杂的 JavaScript 函数
function debounce(fn, delay) {
  let timer = null;
  
  return function(...args) {
    if (timer) {
      clearTimeout(timer);
    }
    
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  };
}

// 使用示例
const handleSearch = debounce((query) => {
  console.log('Searching for:', query);
  // 发起 API 请求...
}, 300);
\`\`\`

### TypeScript 示例

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: Date;
}

type PartialUser = Partial<User>;
type ReadonlyUser = Readonly<User>;

function createUser(data: Omit<User, 'id' | 'createdAt'>): User {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date(),
    ...data
  };
}
\`\`\`

## 表格

### 员工信息表

| ID | 姓名 | 部门 | 职位 | 入职日期 | 状态 |
|----|------|------|------|----------|------|
| E001 | 张三 | 技术部 | 高级工程师 | 2020-03-15 | 在职 |
| E002 | 李四 | 产品部 | 产品经理 | 2019-08-20 | 在职 |
| E003 | 王五 | 设计部 | UI设计师 | 2021-01-10 | 在职 |
| E004 | 赵六 | 市场部 | 市场专员 | 2022-06-01 | 离职 |
| E005 | 钱七 | 技术部 | 前端工程师 | 2023-02-14 | 在职 |
| E006 | 孙八 | 运营部 | 运营主管 | 2018-11-30 | 在职 |

### 产品定价表

| 套餐 | 月付价格 | 年付价格 | 存储空间 | 用户数 | 支持 |
|------|----------|----------|----------|--------|------|
| 免费版 | ¥0 | ¥0 | 5GB | 1 | 社区支持 |
| 基础版 | ¥49 | ¥499 | 100GB | 5 | 邮件支持 |
| 专业版 | ¥199 | ¥1999 | 1TB | 25 | 优先支持 |
| 企业版 | ¥999 | ¥9999 | 无限 | 无限 | 7x24 专属 |

## 分割线

---

## 数学公式（可选）

行内公式：$E = mc^2$

块级公式：

$$
\sum_{i=1}^{n} x_i = x_1 + x_2 + \ldots + x_n
$$

---

*希望这个示例能让你看到 Markdown 流式渲染的完整效果！*`
  },
  {
    trigger: '讲解TypeScript的高级特性',
    content: `# TypeScript 高级特性详解

TypeScript 提供了许多强大的高级特性，可以帮助你编写更安全、更可维护的代码。

## 1. 高级类型

### 1.1 条件类型

条件类型允许你根据类型条件选择不同的类型：

\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<string>;    // true
type B = IsString<number>;    // false

// 提取函数返回类型
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function greet(): string {
  return "Hello";
}

type GreetReturn = ReturnType<typeof greet>;  // string
\`\`\`

### 1.2 映射类型

映射类型可以基于现有类型创建新类型：

\`\`\`typescript
// 将所有属性变为可选
type Partial<T> = {
  [P in keyof T]?: T[P];
};

// 将所有属性变为只读
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

// 自定义映射：将所有属性转为 Promise
type Promisify<T> = {
  [K in keyof T]: Promise<T[K]>;
};

interface User {
  name: string;
  age: number;
}

type AsyncUser = Promisify<User>;
// { name: Promise<string>; age: Promise<number>; }
\`\`\`

### 1.3 模板字面量类型

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type ClickEvent = EventName<'click'>;      // 'onClick'
type ChangeEvent = EventName<'change'>;    // 'onChange'

// 联合类型的分发
type HTMLEvents = 'click' | 'change' | 'submit';
type EventHandlers = {
  [K in HTMLEvents as EventName<K>]: () => void;
};
// { onClick: () => void; onChange: () => void; onSubmit: () => void; }
\`\`\`

## 2. 类型体操实战

### 2.1 实现 Awaited

\`\`\`typescript
type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T;

type P1 = MyAwaited<Promise<string>>;                  // string
type P2 = MyAwaited<Promise<Promise<number>>>;         // number
type P3 = MyAwaited<Promise<Promise<Promise<boolean>>>>; // boolean
\`\`\`

### 2.2 实现 DeepReadonly

\`\`\`typescript
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object 
    ? T[P] extends Function 
      ? T[P] 
      : DeepReadonly<T[P]> 
    : T[P];
};

interface Nested {
  a: string;
  b: {
    c: number;
    d: {
      e: boolean;
    };
  };
}

type ReadonlyNested = DeepReadonly<Nested>;
// 所有层级都变为只读
\`\`\`

## 3. 实用工具类型

| 工具类型 | 用途 | 示例 |
|----------|------|------|
| Partial<T> | 所有属性变为可选 | Partial<User> |
| Required<T> | 所有属性变为必选 | Required<User> |
| Readonly<T> | 所有属性变为只读 | Readonly<User> |
| Pick<T, K> | 选择部分属性 | Pick<User, 'id' | 'name'> |
| Omit<T, K> | 排除部分属性 | Omit<User, 'password'> |
| Exclude<T, U> | 从联合类型排除 | Exclude<'a' | 'b', 'a'> |
| Extract<T, U> | 提取交集类型 | Extract<'a' | 'b', 'a'> |
| NonNullable<T> | 排除 null/undefined | NonNullable<string | null> |
| ReturnType<T> | 获取函数返回类型 | ReturnType<typeof fn> |
| Parameters<T> | 获取函数参数类型 | Parameters<typeof fn> |

## 4. 装饰器

\`\`\`typescript
// 类装饰器
function LogClass(constructor: Function) {
  console.log('Class created:', constructor.name);
}

// 方法装饰器
function LogMethod(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function(...args: any[]) {
    console.log('Calling', key, 'with args:', args);
    const result = original.apply(this, args);
    console.log('Result:', result);
    return result;
  };
}

@LogClass
class Calculator {
  @LogMethod
  add(a: number, b: number): number {
    return a + b;
  }
}

const calc = new Calculator();
calc.add(1, 2);  // 输出日志
\`\`\`

## 5. 类型安全最佳实践

1. **启用严格模式**：在 tsconfig.json 中设置 \`"strict": true\`
2. **使用 const 断言**：\`const config = { api: '/api' } as const\`
3. **避免 any**：使用 \`unknown\` 代替 \`any\`
4. **类型守卫**：编写自定义类型守卫函数
5. **品牌类型**：使用 \`type UserId = string & { __brand: 'UserId' }\`

掌握这些高级特性，可以让你的 TypeScript 代码更加优雅和安全！`
  }
];

export const getMockResponse = (query: string): string => {
  const matched = MOCK_RESPONSES.find(r => 
    query.includes(r.trigger) || r.trigger.includes(query)
  );
  
  if (matched) {
    return matched.content;
  }
  
  return defaultResponse(query);
};

const defaultResponse = (query: string): string => {
  return `# 关于 "${query}" 的回答

这是一个流式 Markdown 渲染的演示。

## 核心功能展示

### 实时渲染

- **粗体** 和 *斜体* 实时显示
- 列表项逐条渲染
- 代码块语法高亮
- **表格流式渲染**（重点）

## 性能对比数据

| 指标 | 传统渲染 | 流式渲染 | 提升比例 |
|------|----------|----------|----------|
| 首屏时间 | 1200ms | 80ms | 93% |
| 交互响应 | 等待完成 | 实时响应 | - |
| 体验评分 | 65分 | 95分 | 46% |
| 内存占用 | 稳定 | 略高 | -5% |
| 代码复杂度 | 简单 | 中等 | - |

### 表格渲染流程

1. 检测到表格开始符 \`|\`
2. 解析表头行
3. 解析分隔线行
4. **逐行解析数据**，每解析完一行立即渲染
5. 检测到表格结束，完成渲染

## 代码示例

\`\`\`typescript
interface StreamRenderOptions {
  speed: number;
  onChunk: (text: string) => void;
  onComplete: () => void;
}

async function streamMarkdown(
  content: string,
  options: StreamRenderOptions
): Promise<void> {
  const { speed, onChunk, onComplete } = options;
  
  for (let i = 0; i < content.length; i++) {
    await delay(speed);
    onChunk(content[i]);
  }
  
  onComplete();
}
\`\`\`

希望这个演示能帮助你理解流式渲染的工作原理！`;
};
