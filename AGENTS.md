# 奕境 - 围棋教学与练习平台

## 项目概述
「奕境」是一个沉浸式的围棋学习平台，将古老的围棋智慧与现代交互设计融合。界面以日式枯山水为灵感，营造禅意氛围，让用户在宁静中品味棋道。

## 技术栈
- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4

## 目录结构
```
src/
├── app/
│   ├── page.tsx          # 首页（交互式棋盘演示）
│   ├── learn/page.tsx    # 学习页面（教程列表 + 内容）
│   ├── practice/page.tsx # 练习页面（题目列表 + 答题）
│   ├── layout.tsx        # 根布局
│   └── globals.css       # 全局样式
├── components/
│   ├── go-board.tsx      # 围棋棋盘组件
│   ├── control-panel.tsx # 控制面板 + 落子记录
│   ├── navigation.tsx     # 导航栏
│   ├── lesson-card.tsx    # 课程/题目卡片
│   ├── auth-dialog.tsx   # 全局登录/注册弹窗
│   └── client-wrapper.tsx # 客户端 Provider 包装器
├── context/
│   ├── game-context.tsx   # 游戏状态管理
│   └── auth-context.tsx   # 全局认证状态管理
├── hooks/
│   └── use-local-storage.ts # localStorage hook
└── lib/
    ├── types.ts           # 类型定义 + 练习题数据(100题)
    ├── go-engine.ts       # 围棋规则引擎
    ├── auth.ts            # 账户认证模块
    ├── lessons.ts         # 课程数据入口(531课)
    └── lessons-generator.ts # 500课程序化生成引擎
```

## 核心功能

### 1. 交互式棋盘
- 支持 9×9、13×13、19×19 三种棋盘
- 点击落子，带预览效果
- 最后落子标记
- 星位点标记
- 坐标显示

### 2. 围棋规则引擎
- 气的计算（BFS 遍历连通块）
- 提子判定
- 禁入点检测（禁止自杀）
- 打劫规则
- 坐标转换

### 3. AI 对弈
- 简单 AI 策略（评估函数选优）
- 优先吃子、救己方危险棋
- AI 思考动画

### 4. 学习模块
- 5 课入门教程
- 交互式棋盘演示
- 步骤导航

### 5. 练习模块
- 8 道练习题（吃子、死活）
- 难度分级
- 提示系统
- 答案验证与解析

## 开发命令
```bash
# 安装依赖
pnpm install

# 开发模式
pnpm dev

# 构建
pnpm build

# 生产模式
pnpm start
```

## 关键实现

### 棋盘渲染 (go-board.tsx)
- 使用 CSS Grid 定位交叉点
- 棋子使用 radial-gradient 实现立体效果
- 最后落子使用 ring 标记

### 规则引擎 (go-engine.ts)
- `getGroupAndLiberties()`: BFS 遍历同色连通块
- `isLegalMove()`: 检查落子合法性
- `playMove()`: 执行落子并处理提子
- `getAIMove()`: 简单 AI 评估

### 状态管理 (game-context.tsx)
- React Context + useReducer
- 动作类型: PLAY_MOVE, UNDO_MOVE, RESET, SET_MODE 等
- AI 自动落子通过 useEffect 触发
