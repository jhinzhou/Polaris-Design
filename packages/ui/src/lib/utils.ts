import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * shadcn-vue 约定的类名合并工具。从 shadcn-vue 粘贴的组件直接依赖 `cn(...)`，
 * 保留同名同签名，保证「复制即用」。
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
