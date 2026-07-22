<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@polaris/ui'
import { useThemeStore } from './useThemeStore'
import ThemeEditor from './ThemeEditor.vue'
import ThemePreview from './ThemePreview.vue'
import ThemeExport from './ThemeExport.vue'

const store = useThemeStore()
const showExport = ref(false)

function onImport(raw: string) {
  if (store.importJson(raw)) showExport.value = false
}
</script>

<template>
  <div class="studio">
    <aside class="studio__editor">
      <div class="studio__title">主题配置</div>
      <div class="studio__toolbar">
        <Button size="small" variant="secondary" @click="store.applyPreset('light')">亮色预设</Button>
        <Button size="small" variant="secondary" @click="store.applyPreset('dark')">暗色预设</Button>
        <Button size="small" variant="outline" @click="store.reset()">恢复默认</Button>
        <Button size="small" @click="showExport = true">导入 / 导出</Button>
      </div>
      <ThemeEditor :current="store.current" @patch="store.patch" @preset="store.applyPreset" />
    </aside>
    <main class="studio__preview">
      <ThemePreview />
    </main>
    <ThemeExport
      v-model="showExport"
      :json="store.exportJson()"
      :error="store.importError.value"
      @import="onImport"
    />
  </div>
</template>
