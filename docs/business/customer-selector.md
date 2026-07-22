# CustomerSelector

选择系统中的客户，输出 `CustomerId`。查询、分页、权限与状态过滤均封装在组件内部。

## Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| modelValue | `CustomerId \| null` | `null` | 当前选中客户 ID |
| status | `'active' \| 'all'` | `active` | 客户状态过滤范围 |
| disabled | `boolean` | `false` | 禁用 |
| readonly | `boolean` | `false` | 只读（展示态必须为 true） |
| error | `string` | - | 校验错误信息 |

## Events

| 名称 | 载荷 |
| --- | --- |
| update:modelValue | `CustomerId \| null` |
| change | `CustomerSummary \| null` |

## ✅ 正确用法

```vue
<CustomerSelector v-model="form.customerId" status="active" @change="onCustomerChange" />
```

## ⛔ 反例

```vue
<!-- 错误：页面自行请求客户数据再塞给普通 Select -->
<Select :options="customers" />
```

应使用 `CustomerSelector`，因为客户查询、分页、权限和状态过滤已封装在组件内部。页面**不得**自行调用客户接口。
