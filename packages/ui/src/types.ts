/**
 * 全库统一契约。所有组件的尺寸/状态/表单命名都从这里派生，
 * 保证「对人一致、对 AI 可预测」。禁止某组件叫 value、另一个叫 checked。
 */

export type Size = 'small' | 'medium' | 'large'

export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

export type Status = 'default' | 'success' | 'warning' | 'danger' | 'info'

export type Orientation = 'horizontal' | 'vertical'

export type Placement = 'top' | 'right' | 'bottom' | 'left'

export type FormControlVariant = 'outline' | 'filled' | 'underlined' | 'borderless'

export type ControlRadius = 'none' | 'small' | 'medium' | 'large' | 'full' | number

export interface FormControlAppearanceProps {
  /** 控件宽度；默认 320px，在 Form 内自动占满可用宽度。 */
  width?: string | number
  variant?: FormControlVariant
  radius?: ControlRadius
}

/** 所有表单控件统一的 Props 基线。具体组件在此之上扩展。 */
export interface FormControlProps<T> extends FormControlAppearanceProps {
  modelValue?: T
  disabled?: boolean
  readonly?: boolean
  loading?: boolean
  placeholder?: string
  size?: Size
  clearable?: boolean
  name?: string
  autocomplete?: string
  autofocus?: boolean
  ariaLabel?: string
  /** 校验错误信息；非空即进入 error 视觉态。 */
  error?: string
}

/** 所有表单控件统一的事件命名。 */
export interface FormControlEmits<T> {
  (e: 'update:modelValue', value: T): void
  (e: 'input', value: T, event?: Event): void
  (e: 'change', value: T, event?: Event): void
  (e: 'clear', event?: MouseEvent): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
}

/** 浮层组件统一使用 modelValue 表达显隐，避免 open/visible 混用。 */
export interface OverlayControlProps {
  modelValue?: boolean
  disabled?: boolean
  placement?: Placement
}

export interface OverlayControlEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'openChange', value: boolean): void
  (e: 'close'): void
}

/** 集合组件共享的加载、空状态和尺寸契约。 */
export interface CollectionStateProps {
  loading?: boolean
  disabled?: boolean
  size?: Size
  emptyText?: string
}

export interface SelectOption<V = string | number> {
  label: string
  value: V
  disabled?: boolean
}
