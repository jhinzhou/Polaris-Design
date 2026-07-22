# AI 友好组件库

“AI 友好”不是为模型额外写一份说明，而是让组件本身成为**可检索、可比较、可校验、可组合**的结构化能力。

Polaris 对基础组件与业务组件采用两层契约：

- 基础组件清单描述通用 UI 能力、Props、事件、适用/禁用场景、可访问性与正确示例。
- 业务组件 Manifest 额外描述领域语义、组合规则，并使用 Zod Schema 校验 AI 生成的 Props。

## 给 Agent 的入口

| 资源 | 用途 |
| --- | --- |
| [`/llms.txt`](/llms.txt) | 最短接入指引与稳定资源入口 |
| [`/ai/base-components.json`](/ai/base-components.json) | 77 个基础组件的机器可读清单 |
| [`/ai/manifests.json`](/ai/manifests.json) | 业务组件 Manifest 索引 |
| `@polaris/ui/manifest` | 运行时 TypeScript 注册表 |

## 基础组件选择流程

```ts
import {
  baseComponentManifests,
  getBaseComponentManifest
} from '@polaris/ui/manifest'

const button = getBaseComponentManifest('button')

// 生成前检查：
button?.usage.recommended // 推荐场景
button?.usage.avoid       // 不适合的场景
button?.props             // 公开 Props 契约
button?.example           // 最小正确示例
```

## Agent 生成规则

1. 先根据 `description`、`tags`、`usage.recommended` 检索候选组件。
2. 读取 `usage.avoid`，排除语义相似但场景错误的组件。
3. 只使用 `props` 中声明的公开属性，不依赖内部 class。
4. 表单控件统一使用 `v-model`，也就是 `modelValue / update:modelValue`。
5. 优先使用语义变体与 Design Token，不写死组件内部颜色、间距或圆角。
6. 只有出现明确领域含义时才升级到业务组件。

## 提示词模板

```text
你正在使用 @polaris/ui 构建 Vue 3 页面。
先读取 /ai/base-components.json，根据 recommended/avoid 选择组件。
只使用清单中声明的 Props、Events 和 Slots。
所有表单控件使用 v-model；不要覆盖组件内部 class。
若需求包含客户、产品、权限或授权等领域语义，再读取业务组件 Manifest。
生成代码后，逐项核对 Props 类型和可访问性规则。
```

## 为什么保持单一事实来源

组件目录、组件详情、Props 表格与 JSON 清单都读取 `packages/ui/src/manifest.ts`。新增或修改组件后运行 `pnpm --filter polaris-docs gen:base`，文档页和机器资源会同时更新，避免文档与代码长期漂移。
