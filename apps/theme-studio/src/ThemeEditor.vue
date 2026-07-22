<script setup lang="ts">
import { Select } from '@polaris/ui'
import type { Theme } from '@polaris/tokens'

const props = defineProps<{ current: Theme }>()
const emit = defineEmits<{
  (e: 'patch', p: Record<string, unknown>): void
  (e: 'preset', mode: 'light' | 'dark'): void
}>()

/** 只暴露有限 Token —— 有限配置能力换取全局一致性。 */
const COLOR_FIELDS = [
  ['primary', '品牌主色'],
  ['background', '页面背景'],
  ['surface', '卡片背景'],
  ['textPrimary', '主文字'],
  ['border', '边框']
] as const

function setColor(key: string, value: string) {
  emit('patch', { tokens: { colors: { [key]: value } } })
}
function setMode(mode: 'light' | 'dark') {
  // 切换明暗需连同该模式的整套颜色令牌一起应用，否则只改标记、颜色不变。
  emit('preset', mode)
}
</script>

<template>
  <div>
    <div class="editor-group">
      <div class="editor-group__title">颜色</div>
      <div v-for="[key, label] in COLOR_FIELDS" :key="key" class="editor-row">
        <span class="editor-row__label">{{ label }}</span>
        <input
          type="color"
          :value="(props.current.tokens.colors as unknown as Record<string, string>)[key]"
          @input="setColor(key, ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <div class="editor-group">
      <div class="editor-group__title">字号 / 圆角 / 控件</div>
      <div class="editor-row">
        <span class="editor-row__label">基础字号</span>
        <input type="range" min="12" max="18" :value="props.current.tokens.typography.fontSizeBase"
          @input="emit('patch', { tokens: { typography: { fontSizeBase: +($event.target as HTMLInputElement).value } } })" />
      </div>
      <div class="editor-row">
        <span class="editor-row__label">圆角</span>
        <Select :model-value="props.current.radiusLevel" :options="[
          { label: '无', value: 'none' }, { label: '小', value: 'small' },
          { label: '中', value: 'medium' }, { label: '大', value: 'large' }]"
          @update:model-value="(v) => emit('patch', { radiusLevel: v, tokens: {} })" />
      </div>
      <div class="editor-row">
        <span class="editor-row__label">按钮高度</span>
        <input type="range" min="24" max="44" :value="props.current.tokens.component.buttonHeight"
          @input="emit('patch', { tokens: { component: { buttonHeight: +($event.target as HTMLInputElement).value, inputHeight: +($event.target as HTMLInputElement).value } } })" />
      </div>
    </div>

    <div class="editor-group">
      <div class="editor-group__title">密度 / 模式</div>
      <div class="editor-row">
        <span class="editor-row__label">表格密度</span>
        <Select :model-value="props.current.density" :options="[
          { label: '紧凑', value: 'compact' }, { label: '默认', value: 'default' },
          { label: '宽松', value: 'comfortable' }]"
          @update:model-value="(v) => emit('patch', { density: v, tokens: {} })" />
      </div>
      <div class="editor-row">
        <span class="editor-row__label">明暗模式</span>
        <Select :model-value="props.current.mode" :options="[
          { label: '亮色', value: 'light' }, { label: '暗色', value: 'dark' }]"
          @update:model-value="(v) => setMode(v as 'light' | 'dark')" />
      </div>
    </div>
  </div>
</template>
