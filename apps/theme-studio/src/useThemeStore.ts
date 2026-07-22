import { reactive, ref } from 'vue'
import {
  createThemeRuntime,
  defaultTheme,
  darkTheme,
  parseTheme,
  type PartialTheme,
  type Theme
} from '@polaris/tokens'

/** 全局唯一主题运行时。编辑器修改 → patch → CSS 变量级联，预览区无需重渲染。 */
const runtime = createThemeRuntime()
const current = reactive<Theme>(structuredClone(runtime.current))
runtime.subscribe((t) => Object.assign(current, t))

export function useThemeStore() {
  const importError = ref('')

  function patch(p: PartialTheme) {
    runtime.patch(p)
  }
  function reset() {
    runtime.reset()
  }
  function applyPreset(name: 'light' | 'dark') {
    runtime.apply(name === 'dark' ? darkTheme : defaultTheme)
  }
  function exportJson(): string {
    return JSON.stringify(runtime.current, null, 2)
  }
  function importJson(raw: string): boolean {
    importError.value = ''
    let obj: unknown
    try {
      obj = JSON.parse(raw)
    } catch {
      importError.value = 'JSON 格式错误'
      return false
    }
    const result = parseTheme(obj)
    if (!result.success) {
      importError.value = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('；')
      return false
    }
    runtime.apply(result.data)
    return true
  }

  return { current, importError, patch, reset, applyPreset, exportJson, importJson }
}
