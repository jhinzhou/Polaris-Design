# 组件 Manifest

> 契约同源于 `@polaris/business-ui/manifest` 的组件注册表。运行 `pnpm --filter polaris-docs gen:manifest` 可从注册表重新生成本页与 `manifests.json`。

每个 Manifest 结构：

```ts
interface ComponentManifest {
  name: string
  description: string
  category: 'business-input' | 'business-display' | 'business-action' | 'business-capability'
  props: Record<string, PropSpec>
  events: Record<string, EventSpec>
  usage: { recommended: string[]; prohibited: string[] }
  constraints: string[]
  composition?: { allowedParents?; prohibitedParents?; allowedChildren? }
  examples: { title; code; kind: 'good' | 'bad'; reason? }[]
  propsSchema: ZodTypeAny   // 可校验
}
```

## 已注册组件

| 组件 | 分类 | 说明 |
| --- | --- | --- |
| `CustomerSelector` | business-input | 选择客户，输出 CustomerId |
| `ProductSelector` | business-input | 选择产品，输出 ProductId |
| `AuthorizationStatus` | business-display | 统一展示授权状态标记 |
| `PermissionButton` | business-action | 带权限校验的操作按钮 |

## 组合规则示例

```text
SearchPanel
 ├── CustomerSelector
 ├── ProductSelector
 └── Select(状态)

DataTableCell
 ├── AuthorizationStatus
 └── PermissionButton
```

`CustomerSelector` 的 `prohibitedParents` 含 `DataTableCell`：AI 不能把它塞进表格单元格。

## 校验流程

```text
AI 生成 { component, props }
        ↓  componentRegistry 是否注册？否 → 拒绝
        ↓  manifest.propsSchema.safeParse(props)
        ↓  失败 → 把 issues 反馈给 AI 修正
        ↓  成功 → 进入代码/渲染
```
