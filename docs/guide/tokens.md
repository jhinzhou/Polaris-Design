# 设计令牌

主题系统是组件库的地基。主题配置页**不允许**直接改 CSS，只允许修改有限的 Design Tokens。

## 铁律

组件内部只能使用 Token：

```css
/* ✅ 正确 */
.pl-btn {
  height: var(--polaris-button-height);
  border-radius: var(--polaris-radius-md);
  background: var(--polaris-color-primary);
}

/* ⛔ 禁止：写死值 */
.pl-btn {
  height: 32px;
  border-radius: 6px;
  background: #1677ff;
}
```

## 令牌分组

| 分组 | 内容 |
| --- | --- |
| `colors` | primary / success / warning / danger / info / background / surface / textPrimary / textSecondary / textPlaceholder / border |
| `typography` | fontFamily / fontSizeBase / 三档字重 / lineHeightBase |
| `spacing` | xs / sm / md / lg / xl |
| `radius` | sm / md / lg（受 radiusLevel 缩放） |
| `component` | buttonHeight / inputHeight / tableRowHeight / dialogRadius（受 density 缩放） |

## 有限配置换取一致性

主题系统的定位是：**有限配置能力，换取整个系统的一致性和可维护性**。

第一版**不开放**：任意 CSS、任意选择器、组件内部 DOM、逐组件几十项样式、脚本、`!important` 覆盖。
