import type { Theme } from '../types'
import { defaultTheme } from './default-theme'

/** 默认暗色主题。仅覆盖颜色语义，其余令牌沿用默认，保证明暗切换下尺寸/间距一致。 */
export const darkTheme: Theme = {
  ...defaultTheme,
  name: 'Polaris Dark',
  mode: 'dark',
  tokens: {
    ...defaultTheme.tokens,
    colors: {
      primary: '#FAFAFA',
      success: '#22C55E',
      warning: '#F59E0B',
      danger: '#EF4444',
      info: '#A1A1AA',
      background: '#09090B',
      surface: '#18181B',
      textPrimary: '#FAFAFA',
      textSecondary: '#A1A1AA',
      textPlaceholder: '#71717A',
      border: '#27272A'
    }
  }
}
