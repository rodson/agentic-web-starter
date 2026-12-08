# 设计系统与视觉约束（DESIGN_SYSTEM.md）

本规范服务于 **无设计稿场景下使用 shadcn/ui + Tailwind CSS v4 快速落地高质感 Web 应用**。所有页面与组件开发必须遵守本规范；当某个业务需要定制品牌风格时，先更新本文件与 `src/app/globals.css`，再开发基准参考页。

---

## 1. 核心审美原则（反“AI 模板味”铁律）

- **克制、中性、有层级**：90% 以上面积使用中性色（`background`、`card`、`muted`、`border`），仅在主按钮、当前激活状态与关键焦点上使用单一强调色（`primary`）。
- **禁止无意义装饰**：
  - 禁止大面积紫蓝渐变背景、彩虹标签、炫光阴影与过度动效；
  - 禁止把所有内容千篇一律塞进等宽卡片墙（应结合开放排版区、细边框列表、分栏和卡片形成节奏变化）；
  - 禁止用 Emoji 充当 UI 图标（统一使用 `lucide-react` 线性图标）。
- **真实文案**：禁止使用 Lorem Ipsum 或空洞口号（如“Welcome to your app”），所有占位内容必须贴近真实业务语义。

---

## 2. 语义化 Design Tokens（来源：`src/app/globals.css`）

业务组件**禁止硬编码零散 hex 色值**，统一消费 Tailwind 语义类：

| 用途                   | 语义类                                                     | 约束说明                                 |
| :--------------------- | :--------------------------------------------------------- | :--------------------------------------- |
| 页面底色               | `bg-background text-foreground`                            | 亮色干净冷白底、暗色深灰黑底             |
| 卡片与容器             | `bg-card text-card-foreground border-border`               | 1px 结构细边框，避免重投影               |
| 次级表面与辅助文字     | `bg-muted text-muted-foreground`                           | 用于标签底色、次要说明、代码块           |
| 主强调色               | `bg-primary text-primary-foreground`                       | 仅用于主行动按钮、核心激活态与关键标识   |
| 语义成功 / 警告 / 错误 | `text-emerald-700` / `text-amber-700` / `text-destructive` | 必须搭配文字或图标，不能仅靠颜色传达状态 |

---

## 3. 排版与响应式断点规范

- **字体**：正文与标题使用 `Geist`（`font-sans`），命令、路径、数据 ID、时间戳使用 `Geist Mono`（`font-mono`），数值指标启用 `tabular-nums`。
- **字号层级**：
  - 页面主标题：`text-2xl sm:text-3xl font-semibold tracking-tight`
  - 区块标题：`text-lg font-semibold tracking-tight`
  - 卡片标题：`text-base font-medium`
  - 正文：`text-sm leading-6`
  - 辅助元信息：`text-xs text-muted-foreground`
- **双端布局验收基准**：
  - 桌面端：`1280x800`（内容区最大宽度 `max-w-6xl`，合理使用双栏/侧栏，禁止超长单行文本）
  - 移动端：`390x844`（自动堆叠单栏，禁止横向滚动条与按钮文字截断重叠）

---

## 4. 强制四态与无障碍要求

任意数据驱动视图或交互模块交付前必须覆盖：

1. **Ready（正常态）**：信息层级清晰，首要操作一眼可见。
2. **Loading（加载态）**：与真实内容结构一致的骨架屏或明确的加载反馈，避免布局剧烈跳动。
3. **Empty（空态）**：解释当前为何为空，并提供明确的下一步行动按钮（CTA）。
4. **Error（错误态）**：使用 `Alert`（`variant="destructive"`）给出可理解的失败原因与重试入口，不暴露原始堆栈。
5. **无障碍（a11y）**：全部交互使用语义化原语（`src/components/ui/*`），支持键盘 `Tab` / 方向键切换、具备清晰的 `focus-visible` 焦点环与可访问名称。
