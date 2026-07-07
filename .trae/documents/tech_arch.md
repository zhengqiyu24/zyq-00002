# 墨韵古风文创 - 技术架构文档

## 1. Architecture Design

```mermaid
graph TD
    subgraph Frontend
        A[页面视图层] --> B[路由层]
        B --> C[状态管理层]
        C --> D[API接口层]
        E[公共组件层] --> A
        F[工具方法层] --> A
        F --> C
    end
    subgraph Data
        G[Mock数据]
    end
    D --> G
```

## 2. Technology Description

* **Frontend**: Vue 3 + TypeScript + Vite

* **Router**: Vue Router 4

* **State Management**: Pinia

* **Styling**: SCSS + 自定义CSS变量

* **Icon**: Lucide Vue Next

* **Initialization Tool**: vite-init

## 3. Route Definitions

| Route             | Path             | Purpose        |
| ----------------- | ---------------- | -------------- |
| Home              | /                | 首页，展示诗词推荐、藏品精选 |
| Poems             | /poems           | 诗词典籍列表页        |
| Poem Detail       | /poems/:id       | 诗词详情页          |
| Collections       | /collections     | 古物展馆列表页        |
| Collection Detail | /collections/:id | 藏品详情页          |
| Favorites         | /favorites       | 我的收藏页          |

## 4. API Definitions

### 4.1 诗词接口

| API                   | Method | Description |
| --------------------- | ------ | ----------- |
| /api/poems            | GET    | 获取诗词列表      |
| /api/poems/:id        | GET    | 获取诗词详情      |
| /api/poems/categories | GET    | 获取诗词分类      |

### 4.2 藏品接口

| API                    | Method | Description |
| ---------------------- | ------ | ----------- |
| /api/collections       | GET    | 获取藏品列表      |
| /api/collections/:id   | GET    | 获取藏品详情      |
| /api/collections/types | GET    | 获取藏品类型      |

## 5. Data Model

### 5.1 Data Model Definition

```mermaid
erDiagram
    POEMS {
        string id PK
        string title
        string author
        string dynasty
        string content
        string annotation
        string category
    }
    COLLECTIONS {
        string id PK
        string name
        string image
        string dynasty
        string type
        string description
        string material
    }
    FAVORITES {
        string id PK
        string type
        string item_id
        string user_id
        datetime created_at
    }
```

### 5.2 TypeScript Interface

```typescript
interface Poem {
  id: string
  title: string
  author: string
  dynasty: string
  content: string
  annotation: string
  category: string
}

interface Collection {
  id: string
  name: string
  image: string
  dynasty: string
  type: string
  description: string
  material: string
}

interface Favorite {
  id: string
  type: 'poem' | 'collection'
  itemId: string
  createdAt: string
}
```

## 6. Project Structure

```
src/
├── api/                    # API接口层
│   ├── poems.ts            # 诗词接口
│   └── collections.ts      # 藏品接口
├── components/             # 公共组件层
│   ├── layout/             # 布局组件
│   │   ├── NavBar.vue      # 导航栏
│   │   └── Footer.vue      # 页脚
│   ├── common/             # 通用组件
│   │   ├── InkCard.vue     # 水墨卡片
│   │   ├── InkButton.vue   # 水墨按钮
│   │   └── BookmarkIcon.vue# 书签图标
│   └── specific/           # 特定组件
│       ├── PoemCard.vue    # 诗词卡片
│       ├── CollectionCard.vue # 藏品卡片
│       └── Carousel.vue    # 轮播组件
├── views/                  # 页面视图层
│   ├── Home.vue            # 首页
│   ├── Poems.vue           # 诗词列表页
│   ├── PoemDetail.vue      # 诗词详情页
│   ├── Collections.vue     # 藏品列表页
│   ├── CollectionDetail.vue # 藏品详情页
│   └── Favorites.vue       # 我的收藏页
├── stores/                 # 状态管理层
│   ├── favorites.ts        # 收藏状态
│   └── app.ts              # 应用状态
├── utils/                  # 工具方法层
│   ├── storage.ts          # 本地存储
│   └── helpers.ts          # 辅助函数
├── types/                  # 类型声明层
│   └── index.ts            # 类型定义
├── assets/                 # 静态资源
│   ├── styles/             # 样式文件
│   │   ├── variables.scss  # 变量定义
│   │   ├── mixins.scss     # 混合宏
│   │   └── global.scss     # 全局样式
│   └── images/             # 图片资源
├── router/                 # 路由层
│   └── index.ts            # 路由配置
├── App.vue                 # 根组件
└── main.ts                 # 入口文件
```

## 7. Styling System

### 7.1 Color Variables

```scss
$ink-black: #2c2c2c
$paper-white: #f5f0e6
$vermillion: #c14545
$cyan-blue: #4a6fa5
$ochre: #8b5a2b
$gold: #d4af37
$indigo: #3d5a5a
```

### 7.2 Font Variables

```scss
$font-serif: 'Noto Serif SC', 'Songti SC', serif
$font-display: 'Ma Shan Zheng', cursive
```

### 7.3 Spacing Variables

```scss
$spacing-xs: 8px
$spacing-sm: 16px
$spacing-md: 24px
$spacing-lg: 32px
$spacing-xl: 48px
```

## 8. State Management

### 8.1 Favorites Store

```typescript
interface FavoritesState {
  poems: string[]
  collections: string[]
}

actions: {
  togglePoemFavorite(id: string)
  toggleCollectionFavorite(id: string)
  isPoemFavorite(id: string): boolean
  isCollectionFavorite(id: string): boolean
}
```

## 9. Responsive Breakpoints

| Breakpoint | Width  | Device        |
| ---------- | ------ | ------------- |
| sm         | 576px  | Mobile        |
| md         | 768px  | Tablet        |
| lg         | 992px  | Desktop       |
| xl         | 1200px | Large Desktop |

