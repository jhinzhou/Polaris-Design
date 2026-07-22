# 组件 API 规范

Polaris 的 Props、事件、插槽和公开方法使用同一套命名。组件实现、文档表格、示例和机器可读 Manifest 都必须遵守本页规则。

## 受控状态

所有可受控的主值统一使用 `modelValue` 与 `update:modelValue`，在模板中使用 `v-model`。分页尺寸、表格选中项等附加状态使用具名模型，例如 `pageSize` / `update:pageSize`、`selectedKeys` / `update:selectedKeys`。

`change` 表示用户完成一次有业务含义的提交；需要逐次输入反馈的组件额外提供 `input`。不要用 `onChange`、`valueChange` 或 `visibleChange` 作为 Vue 事件名。

## 打开与关闭

Dialog、Sheet、Popover、Tooltip、Dropdown 等可见性组件统一使用：

| 能力 | 统一命名 | 说明 |
| --- | --- | --- |
| 受控状态 | `modelValue` | `true` 表示打开 |
| 模型更新 | `update:modelValue` | 支持 `v-model` |
| 状态通知 | `openChange` | 每次打开或关闭都触发，参数为 `boolean` |
| 生命周期 | `open` / `close` | 只在对应动作发生时触发 |
| 方位 | `placement` | `top`、`right`、`bottom`、`left` |
| 外部关闭 | `closeOnOutside` / `closeOnOverlay` | 根据是否有遮罩选择准确名称 |
| 键盘关闭 | `closeOnEsc` | 是否允许 Esc 关闭 |

旧版 `side` 仍可运行，但仅作为兼容别名，不再出现在推荐 API 中。

## 表单控件

表单控件共享 `disabled`、`readonly`、`size`、`clearable`、`name`、`autofocus`、`autocomplete`、`ariaLabel`。其中：

- `disabled`：不可聚焦、不可提交、不可操作。
- `readonly`：保留可聚焦与可复制能力，但不能修改。
- `clearable`：显示清空入口，并在清空时依次更新模型并触发 `input`、`change`、`clear`。
- `size`：只使用 `small`、`medium`、`large`，默认 `medium`。
- 输入过程使用 `input`，提交使用 `change`，焦点使用 `focus` / `blur`。

## 可关闭内容

Alert、Tag、Badge、Toast 等统一使用 `closable` Prop 和 `close` 事件。`removable` / `remove` 只作为旧版兼容，不用于新代码。

## 插槽

插槽按内容角色命名，不按视觉位置临时发明名称：

- 主内容：`default`
- 标题与说明：`title`、`description`
- 前后内容：`prefix`、`suffix`；输入框外组合内容使用 `prepend`、`append`
- 操作区：单个扩展动作使用 `action`，容器操作集合使用 `actions`，底部区域使用 `footer`
- 状态内容：`icon`、`loading`、`empty`
- 触发浮层的元素：`trigger`
- 集合项：`item`、`option`、`node`、`cell-{key}`、`header-{key}`，并提供当前数据作为作用域参数

## 事件载荷

事件首先传递业务值，需要时再传原生事件或完整数据对象。例如 `change(value, event)`、`select(key, item)`、`cellClick(row, column, event)`。事件名使用 camelCase，模板监听可使用 kebab-case；文档统一展示源码中的 camelCase 名称。

## 兼容策略

能力补齐可以新增 API，统一命名时不能突然移除旧 API。旧名称至少保留一个次版本，并在类型中标记 `@deprecated`；Manifest 和新示例只展示统一名称。新增组件必须先写 Manifest，再实现组件和案例，最后通过全局契约测试。
