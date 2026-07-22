import type { PolarisComponentName } from './component-names'

type PolarisGlobalComponents = Pick<typeof import('./index'), PolarisComponentName>

declare module 'vue' {
  /** `app.use(PolarisUI)` 全量安装后的模板组件类型。 */
  interface GlobalComponents extends PolarisGlobalComponents {}
}

export {}
