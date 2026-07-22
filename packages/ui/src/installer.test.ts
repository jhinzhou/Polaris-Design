import { createApp } from 'vue'
import { describe, expect, it } from 'vitest'
import Button from './button/Button.vue'
import { PolarisUI } from './installer'
import { polarisComponentNames } from './component-names'
import { PolarisResolver } from './resolver'

describe('Polaris 全量安装', () => {
  it('注册所有公开组件并支持自定义前缀', () => {
    const app = createApp({})
    app.use(PolarisUI, { prefix: 'Pl' })

    expect(app.component('PlButton')).toBe(Button)
    for (const name of polarisComponentNames) {
      expect(app.component(`Pl${name}`), name).toBeTruthy()
    }
  })
})

describe('Polaris 自动按需解析器', () => {
  it('默认解析 Pl 前缀并自动引入样式', () => {
    const resolver = PolarisResolver()
    expect(resolver.resolve('PlButton')).toEqual({
      name: 'Button',
      from: '@polaris/ui',
      sideEffects: ['@polaris/tokens/styles.css', '@polaris/ui/styles.css']
    })
    expect(resolver.resolve('Button')).toBeUndefined()
    expect(resolver.resolve('PlUnknown')).toBeUndefined()
  })

  it('可使用无前缀模式并关闭自动样式', () => {
    const resolver = PolarisResolver({ prefix: '', importStyle: false })
    expect(resolver.resolve('Input')).toEqual({
      name: 'Input',
      from: '@polaris/ui',
      sideEffects: undefined
    })
  })
})
