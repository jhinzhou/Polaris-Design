import type { ZodTypeAny } from 'zod'

/** 组件分类，供编辑器/AI 归类与检索。 */
export type ComponentCategory =
  | 'business-input' // 业务输入（选择器等）
  | 'business-display' // 业务展示（状态标记等）
  | 'business-action' // 业务操作（权限按钮等）
  | 'business-capability' // 业务能力（查询面板/表格等重组件）

export interface PropSpec {
  type: string
  required?: boolean
  default?: unknown
  description: string
}

export interface EventSpec {
  payload: string
  description?: string
}

/** 使用场景约束：AI 最易犯的错是「选错组件」，故推荐/禁止必须显式声明。 */
export interface UsageSpec {
  recommended: string[]
  prohibited: string[]
}

/** 组合规则：限制组件只能出现在特定容器内。 */
export interface CompositionRules {
  allowedParents?: string[]
  prohibitedParents?: string[]
  allowedChildren?: string[]
}

export interface ManifestExample {
  title: string
  code: string
  /** good = 正确示例；bad = 反例，需说明原因。 */
  kind: 'good' | 'bad'
  reason?: string
}

/**
 * 组件契约（Manifest）。同一份数据同时服务：AI Agent / 文档 / 页面编辑器 / DSL 校验器 / 代码生成器。
 */
export interface ComponentManifest {
  name: string
  description: string
  category: ComponentCategory
  props: Record<string, PropSpec>
  events: Record<string, EventSpec>
  usage: UsageSpec
  constraints: string[]
  composition?: CompositionRules
  examples: ManifestExample[]
  /** 可校验的 props Schema（Zod），供进入代码前拦截非法参数。 */
  propsSchema: ZodTypeAny
}
