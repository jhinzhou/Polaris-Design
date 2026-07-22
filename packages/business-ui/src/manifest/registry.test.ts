import { describe, expect, it } from 'vitest'
import { componentRegistry, getManifest, listManifests, validateProps } from './registry'

describe('组件注册表', () => {
  it('注册了全部业务组件且 manifest 名称自洽', () => {
    const names = Object.keys(componentRegistry)
    expect(names).toContain('CustomerSelector')
    expect(names).toContain('PermissionButton')
    for (const [name, entry] of Object.entries(componentRegistry)) {
      expect(entry.manifest.name).toBe(name)
    }
  })

  it('listManifests 返回全部契约', () => {
    expect(listManifests().length).toBe(Object.keys(componentRegistry).length)
  })
})

describe('validateProps（进入代码前拦截）', () => {
  it('未注册组件被拒绝', () => {
    const r = validateProps('NotExist', {})
    expect(r.success).toBe(false)
  })

  it('合法 props 通过并回填默认值', () => {
    const r = validateProps('CustomerSelector', { modelValue: 'c1' })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.status).toBe('active')
  })

  it('非法枚举值被拦截并给出可反馈的 issues', () => {
    const r = validateProps('CustomerSelector', { status: 'archived' })
    expect(r.success).toBe(false)
    if (!r.success) expect(Array.isArray(r.error)).toBe(true)
  })

  it('PermissionButton 类型错误被拦截（string 而非 boolean）', () => {
    const r = validateProps('PermissionButton', { loading: 'yes' })
    expect(r.success).toBe(false)
  })
})

describe('manifest 内容约束', () => {
  it('每个业务组件都声明了推荐与禁止场景', () => {
    for (const m of listManifests()) {
      expect(m.usage.recommended.length).toBeGreaterThan(0)
      expect(m.usage.prohibited.length).toBeGreaterThan(0)
      expect(m.examples.length).toBeGreaterThan(0)
    }
  })
  it('getManifest 可取到 CustomerSelector 约束', () => {
    expect(getManifest('CustomerSelector')?.constraints.length).toBeGreaterThan(0)
  })
})
