import type { ControlRadius, FormControlVariant, Size } from './types'

export interface FormControlAppearance {
  size?: Size
  variant?: FormControlVariant
  radius?: ControlRadius
  width?: string | number
}

export function formControlClasses(base: string, props: FormControlAppearance) {
  return [
    'pl-control', base,
    `pl-control--${props.size ?? 'medium'}`,
    `pl-control--${props.variant ?? 'outline'}`,
    typeof props.radius === 'string' && `pl-control--radius-${props.radius}`
  ]
}

export function formControlStyle(props: FormControlAppearance) {
  const width = props.width == null ? undefined : typeof props.width === 'number' ? `${props.width}px` : props.width
  const borderRadius = typeof props.radius === 'number' ? `${props.radius}px` : undefined
  return { '--pl-control-width': width, '--pl-control-radius': borderRadius }
}
