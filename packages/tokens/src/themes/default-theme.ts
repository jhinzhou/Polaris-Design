import type { Theme } from '../types'

/** 默认亮色主题。采用 shadcn 风格的 Zinc 中性色与近黑主色。 */
export const defaultTheme: Theme = {
  name: 'Polaris Default',
  mode: 'light',
  density: 'default',
  radiusLevel: 'medium',
  tokens: {
    colors: {
      primary: '#18181B',
      success: '#16A34A',
      warning: '#D97706',
      danger: '#DC2626',
      info: '#52525B',
      background: '#FAFAFA',
      surface: '#FFFFFF',
      textPrimary: '#09090B',
      textSecondary: '#71717A',
      textPlaceholder: '#A1A1AA',
      border: '#E4E4E7'
    },
    typography: {
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei', sans-serif",
      fontSizeBase: 14,
      fontWeightNormal: 400,
      fontWeightMedium: 500,
      fontWeightBold: 600,
      lineHeightBase: 1.5715
    },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    radius: { sm: 5, md: 7, lg: 10 },
    component: {
      buttonHeight: 36,
      inputHeight: 36,
      tableRowHeight: 44,
      dialogRadius: 12
    }
  }
}
