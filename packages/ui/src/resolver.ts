import { polarisComponentNameSet } from './component-names'

export interface PolarisResolverOptions {
  /** 模板组件前缀，默认 `Pl`，例如 `<PlButton />`。传空字符串可直接使用 `<Button />`。 */
  prefix?: string
  /** 是否自动引入 Polaris Token 与组件样式。默认 true。 */
  importStyle?: boolean
}

export interface PolarisResolvedComponent {
  name: string
  from: string
  sideEffects?: string[]
}

export interface PolarisComponentResolver {
  type: 'component'
  resolve: (name: string) => PolarisResolvedComponent | undefined
}

/** 供 unplugin-vue-components 使用的自动按需导入解析器。 */
export function PolarisResolver(options: PolarisResolverOptions = {}): PolarisComponentResolver {
  const prefix = options.prefix ?? 'Pl'
  const importStyle = options.importStyle ?? true

  return {
    type: 'component',
    resolve(name) {
      if (prefix && !name.startsWith(prefix)) return undefined
      const componentName = prefix ? name.slice(prefix.length) : name
      if (!polarisComponentNameSet.has(componentName)) return undefined

      return {
        name: componentName,
        from: '@polaris/ui',
        sideEffects: importStyle
          ? ['@polaris/tokens/styles.css', '@polaris/ui/styles.css']
          : undefined
      }
    }
  }
}
