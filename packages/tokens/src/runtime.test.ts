import { describe, expect, it } from 'vitest'
import { createThemeRuntime } from './runtime'
import { themeToCssVars } from './css-vars'
import { parseTheme } from './schema'
import { defaultTheme } from './themes/default-theme'

describe('theme runtime', () => {
  it('注入默认主题的 CSS 变量到 target', () => {
    const el = document.createElement('div')
    const rt = createThemeRuntime({ target: el })
    expect(el.style.getPropertyValue('--polaris-color-primary')).toBe('#18181B')
    expect(el.getAttribute('data-polaris-theme')).toBe('light')
    expect(rt.current.name).toBe('Polaris Default')
  })

  it('patch 一个 token 即级联到 CSS 变量（核心验收）', () => {
    const el = document.createElement('div')
    const rt = createThemeRuntime({ target: el })
    rt.patch({ tokens: { colors: { primary: '#FF0000' } } })
    expect(el.style.getPropertyValue('--polaris-color-primary')).toBe('#FF0000')
    // 未修改的 token 保持不变
    expect(el.style.getPropertyValue('--polaris-color-success')).toBe('#16A34A')
  })

  it('密度影响控件高度缩放', () => {
    const compact = themeToCssVars({ ...defaultTheme, density: 'compact' })
    expect(compact['--polaris-table-row-height']).toBe('39px') // 44 * 0.875
  })

  it('subscribe 收到变更通知', () => {
    const el = document.createElement('div')
    const rt = createThemeRuntime({ target: el })
    let got = ''
    rt.subscribe((t) => (got = t.name))
    rt.patch({ name: 'X' })
    expect(got).toBe('X')
  })

  it('parseTheme 拒绝非法颜色', () => {
    const bad = { ...defaultTheme, tokens: { ...defaultTheme.tokens, colors: { ...defaultTheme.tokens.colors, primary: 'red' } } }
    expect(parseTheme(bad).success).toBe(false)
    expect(parseTheme(defaultTheme).success).toBe(true)
  })
})
