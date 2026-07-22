import { computed, defineComponent, h, ref, type PropType } from 'vue'
import { ChevronDown, ChevronRight, ImagePlus, UploadCloud, X } from '@lucide/vue'
import { formControlClasses, formControlStyle } from '../form-control'
import type { ControlRadius, FormControlVariant, Size } from '../types'
import { useLocale } from '../locale'

const appearanceProps = {
  size: { type: String as PropType<Size>, default: 'medium' },
  variant: { type: String as PropType<FormControlVariant>, default: 'outline' },
  radius: { type: [String, Number] as PropType<ControlRadius>, default: 'medium' },
  width: [String, Number]
}

export interface OptionItem { label: string; value: string | number; disabled?: boolean; children?: OptionItem[] }

export const AutoComplete = defineComponent({
  name: 'AutoComplete', inheritAttrs: false,
  props: { modelValue: { type: String, default: '' }, options: { type: Array as PropType<Array<string | OptionItem>>, default: () => [] }, placeholder: String, disabled: Boolean, readonly: Boolean, clearable: Boolean, loading: Boolean, emptyText: String, ...appearanceProps, filterOption: Function as PropType<(query: string, option: OptionItem) => boolean> },
  emits: ['update:modelValue', 'input', 'change', 'select', 'search', 'clear', 'focus', 'blur', 'openChange'],
  setup(props, { emit, attrs }) {
    const locale = useLocale()
    const open = ref(false)
    const normalized = computed(() => props.options.map(item => typeof item === 'string' ? { label: item, value: item } : item).filter(item => props.filterOption ? props.filterOption(props.modelValue, item) : item.label.toLowerCase().includes(props.modelValue.toLowerCase())))
    const setOpen = (value: boolean) => { if (open.value !== value) { open.value = value; emit('openChange', value) } }
    const choose = (item: OptionItem) => { emit('update:modelValue', String(item.value)); emit('change', String(item.value)); emit('select', item.value, item); setOpen(false) }
    const clear = (event: MouseEvent) => { emit('update:modelValue', ''); emit('input', ''); emit('change', ''); emit('clear', event) }
    return () => h('div', { class: 'pl-autocomplete', style: formControlStyle(props) }, [
      h('div', { class: [...formControlClasses('pl-field', props), `pl-field--${props.size}`, { 'pl-field--disabled': props.disabled || props.readonly }] }, [h('input', { ...attrs, class: 'pl-field__input', value: props.modelValue, placeholder: props.placeholder, disabled: props.disabled, readonly: props.readonly, role: 'combobox', 'aria-expanded': open.value, onFocus: (event: FocusEvent) => { setOpen(true); emit('focus', event) }, onBlur: (event: FocusEvent) => { emit('blur', event); setTimeout(() => setOpen(false)) }, onInput: (e: Event) => { const value = (e.target as HTMLInputElement).value; emit('update:modelValue', value); emit('input', value, e); emit('search', value); setOpen(true) } }), props.loading ? h('span', { class: 'pl-field__action pl-btn__spinner' }) : props.clearable && props.modelValue && !props.disabled && !props.readonly ? h('button', { type: 'button', class: 'pl-field__action', 'aria-label': locale.value.aria.clear, onMousedown: (e: Event) => e.preventDefault(), onClick: clear }, '×') : null]),
      open.value ? h('div', { class: 'pl-autocomplete__menu', role: 'listbox' }, normalized.value.length ? normalized.value.map(item => h('button', { type: 'button', role: 'option', disabled: item.disabled, onMousedown: (e: Event) => e.preventDefault(), onClick: () => choose(item) }, item.label)) : h('div', { class: 'pl-select__empty' }, props.emptyText)) : null
    ])
  }
})

export const Cascader = defineComponent({
  name: 'Cascader',
  props: {
    modelValue: { type: Array as PropType<Array<string | number>>, default: () => [] }, options: { type: Array as PropType<OptionItem[]>, default: () => [] }, placeholder: String, disabled: Boolean, readonly: Boolean,
    clearable: Boolean, searchable: Boolean, loading: Boolean, showPath: { type: Boolean, default: true }, separator: { type: String, default: ' / ' }, changeOnSelect: Boolean,
    ...appearanceProps, emptyText: String, filterOption: Function as PropType<(query: string, path: OptionItem[]) => boolean>
  },
  emits: ['update:modelValue', 'change', 'clear', 'search', 'focus', 'blur', 'openChange'],
  setup(props, { emit, slots }) {
    const locale = useLocale()
    const open = ref(false)
    const query = ref('')
    const levels = computed(() => { const result: OptionItem[][] = [props.options]; let nodes = props.options; for (const value of props.modelValue) { const current = nodes.find(n => n.value === value); if (current?.children?.length) { result.push(current.children); nodes = current.children } } return result })
    const selectedPath = computed(() => { const path: OptionItem[] = []; let nodes = props.options; for (const value of props.modelValue) { const item = nodes.find(node => node.value === value); if (!item) break; path.push(item); nodes = item.children ?? [] } return path })
    const paths = computed(() => { const output: OptionItem[][] = []; const walk = (nodes: OptionItem[], path: OptionItem[] = []) => nodes.forEach(node => { const next = [...path, node]; if (node.children?.length) walk(node.children, next); else output.push(next) }); walk(props.options); return output })
    const searchResults = computed(() => !query.value ? [] : paths.value.filter(path => props.filterOption ? props.filterOption(query.value, path) : path.some(item => item.label.toLowerCase().includes(query.value.toLowerCase()))))
    const updateOpen = (value: boolean) => { if (props.disabled || props.readonly || open.value === value) return; open.value = value; emit('openChange', value) }
    const commit = (next: Array<string | number>, path: OptionItem[]) => { emit('update:modelValue', next); const leaf = path.at(-1); if (props.changeOnSelect || !leaf?.children?.length) { emit('change', next, path); updateOpen(false) } }
    const selectAt = (index: number, value: string) => { const raw = levels.value[index]?.find(item => String(item.value) === value); if (raw) commit([...props.modelValue.slice(0, index), raw.value], [...selectedPath.value.slice(0, index), raw]) }
    const selectPath = (path: OptionItem[]) => { commit(path.map(item => item.value), path); query.value = '' }
    const clear = (event: MouseEvent) => { emit('update:modelValue', []); emit('change', [], []); emit('clear', event); query.value = '' }
    const label = computed(() => props.showPath ? selectedPath.value.map(item => item.label).join(props.separator) : selectedPath.value.at(-1)?.label)
    return () => h('div', { class: ['pl-cascader', `pl-cascader--${props.size}`], style: formControlStyle(props), 'aria-label': props.placeholder }, [
      h('div', { class: [...formControlClasses('pl-field', props), `pl-field--${props.size}`, { 'pl-field--disabled': props.disabled || props.readonly }], role: 'combobox', 'aria-expanded': open.value, tabindex: props.disabled ? -1 : 0, onClick: () => updateOpen(!open.value), onFocus: (event: FocusEvent) => emit('focus', event), onBlur: (event: FocusEvent) => emit('blur', event) }, [
        props.searchable && open.value ? h('input', { class: 'pl-field__input', value: query.value, placeholder: label.value || props.placeholder, onClick: (e: Event) => e.stopPropagation(), onInput: (event: Event) => { query.value = (event.target as HTMLInputElement).value; emit('search', query.value) } }) : h('span', { class: ['pl-select__value', { 'pl-select__value--placeholder': !label.value }] }, label.value || props.placeholder),
        props.loading ? h('span', { class: 'pl-field__action pl-btn__spinner' }) : props.clearable && props.modelValue.length ? h('button', { class: 'pl-field__action', type: 'button', 'aria-label': locale.value.aria.clear, onClick: (event: MouseEvent) => { event.stopPropagation(); clear(event) } }, '×') : h('span', { class: 'pl-select__arrow' }, '⌄')
      ]),
      open.value
        ? h('div', { class: 'pl-cascader__dropdown' }, query.value
          ? (searchResults.value.length
              ? searchResults.value.map(path => h('button', {
                  type: 'button',
                  class: 'pl-cascader__result',
                  onMousedown: (event: Event) => event.preventDefault(),
                  onClick: () => selectPath(path)
                }, slots.option?.({ option: path.at(-1), path }) ?? path.map(item => item.label).join(props.separator)))
              : h('div', { class: 'pl-select__empty' }, slots.empty?.() ?? props.emptyText))
          : h('div', { class: 'pl-cascader__panels' }, levels.value.map((items, index) => h('div', {
              class: 'pl-cascader__panel',
              role: 'listbox',
              'aria-label': `${props.placeholder ?? ''} ${index + 1}`
            }, items.map(item => h('button', {
              type: 'button',
              role: 'option',
              class: ['pl-cascader__option', { active: props.modelValue[index] === item.value }],
              disabled: props.disabled || item.disabled,
              'aria-selected': props.modelValue[index] === item.value,
              onClick: () => selectAt(index, String(item.value))
            }, [
              h('span', slots.option?.({ option: item, path: selectedPath.value.slice(0, index) }) ?? item.label),
              item.children?.length ? h('span', { class: 'pl-cascader__chevron', 'aria-hidden': 'true' }, '›') : null
            ]))))))
        : null
    ])
  }
})

export const ColorPicker = defineComponent({
  name: 'ColorPicker',
  props: { modelValue: { type: String, default: '#18181b' }, disabled: Boolean, showText: { type: Boolean, default: true } }, emits: ['update:modelValue', 'change'],
  setup(props, { emit }) { return () => h('label', { class: ['pl-color-picker', { 'pl-is-disabled': props.disabled }] }, [h('input', { type: 'color', value: props.modelValue, disabled: props.disabled, onInput: (e: Event) => { const value = (e.target as HTMLInputElement).value; emit('update:modelValue', value); emit('change', value) } }), props.showText ? h('code', props.modelValue) : null]) }
})

const nativeTemporal = (name: string, type: 'date' | 'time') => defineComponent({
  name, inheritAttrs: false,
  props: { modelValue: { type: String, default: '' }, placeholder: String, min: String, max: String, disabled: Boolean, readonly: Boolean, ...appearanceProps }, emits: ['update:modelValue', 'change', 'focus', 'blur'],
  setup(props, { emit, attrs }) { return () => h('input', { ...attrs, class: [...formControlClasses('pl-field pl-field__input', props), `pl-field--${props.size}`], style: formControlStyle(props), type, value: props.modelValue, placeholder: props.placeholder, min: props.min, max: props.max, disabled: props.disabled, readonly: props.readonly, onInput: (e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).value), onChange: (e: Event) => emit('change', (e.target as HTMLInputElement).value), onFocus: (e: FocusEvent) => emit('focus', e), onBlur: (e: FocusEvent) => emit('blur', e) }) }
})
export const DatePicker = nativeTemporal('DatePicker', 'date')
export const TimePicker = nativeTemporal('TimePicker', 'time')

export const Form = defineComponent({
  name: 'Form',
  props: { model: { type: Object as PropType<Record<string, unknown>>, default: () => ({}) }, layout: { type: String as PropType<'vertical' | 'horizontal' | 'inline'>, default: 'vertical' }, labelPosition: { type: String as PropType<'top' | 'left' | 'right'>, default: 'top' }, labelWidth: [String, Number], disabled: Boolean }, emits: ['submit', 'reset'],
  setup(props, { slots, emit }) { return () => h('form', { class: ['pl-form', `pl-form--${props.layout}`, `pl-form--label-${props.labelPosition}`, { 'pl-is-disabled': props.disabled }], style: { '--pl-form-label-width': props.labelWidth == null ? undefined : typeof props.labelWidth === 'number' ? `${props.labelWidth}px` : props.labelWidth }, onSubmit: (e: Event) => { e.preventDefault(); if (!props.disabled) emit('submit', props.model, e) }, onReset: (e: Event) => emit('reset', e) }, slots.default?.()) }
})

export const InputNumber = defineComponent({
  name: 'InputNumber',
  props: { modelValue: { type: Number, default: 0 }, min: Number, max: Number, step: { type: Number, default: 1 }, precision: Number, disabled: Boolean, readonly: Boolean, controls: { type: Boolean, default: true }, ...appearanceProps, placeholder: String }, emits: ['update:modelValue', 'input', 'change', 'focus', 'blur'],
  setup(props, { emit }) {
    const locale = useLocale()
    const set = (raw: number, input = false) => { if (props.readonly) return; const bounded = Math.min(props.max ?? Infinity, Math.max(props.min ?? -Infinity, raw)); const value = props.precision == null ? bounded : Number(bounded.toFixed(props.precision)); emit('update:modelValue', value); emit(input ? 'input' : 'change', value) }
    return () => h('div', { class: [...formControlClasses('pl-input-number', props), `pl-input-number--${props.size}`], style: formControlStyle(props) }, [props.controls ? h('button', { type: 'button', disabled: props.disabled || props.readonly || props.modelValue <= (props.min ?? -Infinity), onClick: () => set(props.modelValue - props.step), 'aria-label': locale.value.aria.decrease }, '−') : null, h('input', { type: 'number', value: props.modelValue, min: props.min, max: props.max, step: props.step, placeholder: props.placeholder, disabled: props.disabled, readonly: props.readonly, onInput: (e: Event) => set(Number((e.target as HTMLInputElement).value), true), onChange: (e: Event) => set(Number((e.target as HTMLInputElement).value)), onFocus: (e: FocusEvent) => emit('focus', e), onBlur: (e: FocusEvent) => emit('blur', e) }), props.controls ? h('button', { type: 'button', disabled: props.disabled || props.readonly || props.modelValue >= (props.max ?? Infinity), onClick: () => set(props.modelValue + props.step), 'aria-label': locale.value.aria.increase }, '+') : null])
  }
})

export const InputTag = defineComponent({
  name: 'InputTag',
  props: { modelValue: { type: Array as PropType<string[]>, default: () => [] }, placeholder: String, maxTags: Number, disabled: Boolean, readonly: Boolean, allowDuplicates: Boolean, addOnBlur: Boolean, delimiter: { type: String, default: ',' }, ...appearanceProps }, emits: ['update:modelValue', 'input', 'change', 'remove', 'focus', 'blur'],
  setup(props, { emit }) {
    const locale = useLocale()
    const draft = ref('')
    const update = (next: string[]) => { emit('update:modelValue', next); emit('change', next) }
    const add = () => { const value = draft.value.trim(); if (!value || props.modelValue.length >= (props.maxTags ?? Infinity) || (!props.allowDuplicates && props.modelValue.includes(value))) return; update([...props.modelValue, value]); draft.value = '' }
    const remove = (index: number) => { const removed = props.modelValue[index]; update(props.modelValue.filter((_, i) => i !== index)); emit('remove', removed) }
    return () => h('div', { class: [...formControlClasses('pl-input-tag', props), { 'pl-is-disabled': props.disabled }], style: formControlStyle(props) }, [...props.modelValue.map((tag, i) => h('span', { class: 'pl-input-tag__tag' }, [tag, !props.readonly ? h('button', { type: 'button', disabled: props.disabled, 'aria-label': locale.value.aria.remove(tag), onClick: () => remove(i) }, '×') : null])), h('input', { value: draft.value, placeholder: props.placeholder, disabled: props.disabled, readonly: props.readonly, onInput: (e: Event) => { draft.value = (e.target as HTMLInputElement).value; emit('input', draft.value) }, onFocus: (e: FocusEvent) => emit('focus', e), onBlur: (e: FocusEvent) => { if (props.addOnBlur) add(); emit('blur', e) }, onKeydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === props.delimiter) { e.preventDefault(); add() } } })])
  }
})

export const Mention = defineComponent({
  name: 'Mention',
  props: { modelValue: { type: String, default: '' }, options: { type: Array as PropType<OptionItem[]>, default: () => [] }, prefix: { type: String, default: '@' }, placeholder: String }, emits: ['update:modelValue', 'change', 'select'],
  setup(props, { emit }) {
    const active = computed(() => new RegExp(`\\${props.prefix}([^\\s]*)$`).exec(props.modelValue))
    const matches = computed(() => props.options.filter(item => item.label.toLowerCase().includes(active.value?.[1]?.toLowerCase() ?? '')))
    const choose = (item: OptionItem) => { const value = props.modelValue.replace(new RegExp(`\\${props.prefix}[^\\s]*$`), `${props.prefix}${item.label} `); emit('update:modelValue', value); emit('change', value); emit('select', item.value) }
    return () => h('div', { class: 'pl-mention' }, [h('textarea', { class: 'pl-textarea', value: props.modelValue, placeholder: props.placeholder, onInput: (e: Event) => emit('update:modelValue', (e.target as HTMLTextAreaElement).value) }), active.value && matches.value.length ? h('div', { class: 'pl-mention__menu' }, matches.value.map(item => h('button', { type: 'button', onClick: () => choose(item) }, `${props.prefix}${item.label}`))) : null])
  }
})

export const Rate = defineComponent({
  name: 'Rate',
  props: { modelValue: { type: Number, default: 0 }, count: { type: Number, default: 5 }, allowHalf: Boolean, readonly: Boolean, disabled: Boolean }, emits: ['update:modelValue', 'change'],
  setup(props, { emit }) { const locale = useLocale(); const set = (value: number) => { if (!props.readonly && !props.disabled) { emit('update:modelValue', value); emit('change', value) } }; return () => h('div', { class: ['pl-rate', { 'pl-is-disabled': props.disabled }], role: 'radiogroup', 'aria-label': locale.value.aria.rate }, Array.from({ length: props.count }, (_, i) => h('button', { type: 'button', role: 'radio', 'aria-checked': props.modelValue >= i + 1, disabled: props.disabled, onClick: () => set(i + 1) }, props.modelValue >= i + 1 ? '★' : '☆'))) }
})

export interface TransferItem { key: string; title: string; disabled?: boolean }
export const Transfer = defineComponent({
  name: 'Transfer',
  props: { modelValue: { type: Array as PropType<string[]>, default: () => [] }, data: { type: Array as PropType<TransferItem[]>, default: () => [] }, titles: Array as unknown as PropType<[string, string]>, disabled: Boolean }, emits: ['update:modelValue', 'change'],
  setup(props, { emit }) {
    const selected = ref<string[]>([])
    const move = (right: boolean) => { const next = right ? [...new Set([...props.modelValue, ...selected.value])] : props.modelValue.filter(key => !selected.value.includes(key)); emit('update:modelValue', next); emit('change', next); selected.value = [] }
    const panel = (right: boolean) => { const items = props.data.filter(item => props.modelValue.includes(item.key) === right); const title = props.titles?.[right ? 1 : 0]; return h('section', { class: 'pl-transfer__panel' }, [title ? h('strong', title) : null, ...items.map(item => h('label', [h('input', { type: 'checkbox', disabled: props.disabled || item.disabled, checked: selected.value.includes(item.key), onChange: (e: Event) => selected.value = (e.target as HTMLInputElement).checked ? [...selected.value, item.key] : selected.value.filter(key => key !== item.key) }), item.title]))]) }
    return () => h('div', { class: 'pl-transfer' }, [panel(false), h('div', { class: 'pl-transfer__actions' }, [h('button', { type: 'button', disabled: props.disabled, onClick: () => move(true) }, '→'), h('button', { type: 'button', disabled: props.disabled, onClick: () => move(false) }, '←')]), panel(true)])
  }
})

export interface TreeOption { key: string; title: string; disabled?: boolean; children?: TreeOption[] }
export const TreeSelect = defineComponent({
  name: 'TreeSelect',
  props: { modelValue: { type: String, default: '' }, data: { type: Array as PropType<TreeOption[]>, default: () => [] }, placeholder: String, disabled: Boolean, readonly: Boolean, clearable: Boolean, searchable: Boolean, ...appearanceProps }, emits: ['update:modelValue', 'change', 'clear', 'search', 'openChange'],
  setup(props, { emit, slots }) {
    const open = ref(false)
    const query = ref('')
    const expanded = ref<string[]>([])
    const flatten = (items: TreeOption[], depth = 0): Array<TreeOption & { depth: number }> => items.flatMap(item => [{ ...item, depth }, ...flatten(item.children ?? [], depth + 1)])
    const all = computed(() => flatten(props.data))
    const selected = computed(() => all.value.find(item => item.key === props.modelValue))
    const setOpen = (value: boolean) => { if (props.disabled || props.readonly || open.value === value) return; open.value = value; emit('openChange', value) }
    const choose = (item: TreeOption) => { emit('update:modelValue', item.key); emit('change', item.key, item); setOpen(false) }
    const visibleNodes = computed(() => {
      if (query.value) return all.value.filter(item => item.title.toLowerCase().includes(query.value.toLowerCase()))
      const output: Array<TreeOption & { depth: number }> = []
      const walk = (items: TreeOption[], depth = 0) => items.forEach(item => { output.push({ ...item, depth }); if (item.children?.length && expanded.value.includes(item.key)) walk(item.children, depth + 1) })
      walk(props.data); return output
    })
    return () => h('div', { class: 'pl-tree-select', style: formControlStyle(props) }, [h('button', { type: 'button', class: [...formControlClasses('pl-field pl-select__trigger', props), { 'pl-field--disabled': props.disabled || props.readonly }], disabled: props.disabled, onClick: () => setOpen(!open.value) }, [h('span', { class: ['pl-select__value', { 'pl-select__value--placeholder': !selected.value }] }, selected.value?.title ?? props.placeholder), props.clearable && selected.value && !props.readonly ? h(X, { size: 14, onClick: (event: MouseEvent) => { event.stopPropagation(); emit('update:modelValue', ''); emit('change', '', undefined); emit('clear', event) } }) : h(ChevronDown, { size: 15 })]), open.value ? h('div', { class: 'pl-tree-select__dropdown' }, [props.searchable ? h('input', { class: 'pl-tree-select__search', value: query.value, placeholder: props.placeholder, onInput: (event: Event) => { query.value = (event.target as HTMLInputElement).value; emit('search', query.value) } }) : null, h('div', { class: 'pl-tree-select__list' }, visibleNodes.value.map(item => h('div', { class: 'pl-tree-select__row', style: { paddingLeft: `${8 + item.depth * 20}px` } }, [item.children?.length && !query.value ? h('button', { type: 'button', class: 'pl-tree-select__expand', onClick: () => expanded.value = expanded.value.includes(item.key) ? expanded.value.filter(key => key !== item.key) : [...expanded.value, item.key] }, h(ChevronRight, { size: 14, style: { transform: expanded.value.includes(item.key) ? 'rotate(90deg)' : undefined } })) : h('span', { class: 'pl-tree-select__indent' }), h('button', { type: 'button', class: ['pl-tree-select__option', { active: item.key === props.modelValue }], disabled: item.disabled, onClick: () => choose(item) }, slots.option?.({ option: item }) ?? item.title)])))]) : null])
  }
})

export const Upload = defineComponent({
  name: 'Upload',
  props: { accept: String, multiple: Boolean, disabled: Boolean, maxSize: Number, limit: Number, type: { type: String as PropType<'button' | 'dropzone' | 'picture-card'>, default: 'button' }, /** @deprecated 使用 type="dropzone" */ drag: Boolean, buttonText: String, tip: String, showFileList: { type: Boolean, default: true }, fileList: { type: Array as PropType<File[]>, default: () => [] }, ...appearanceProps }, emits: ['change', 'reject', 'exceed', 'remove', 'preview'],
  setup(props, { slots, emit }) {
    const locale = useLocale()
    const files = ref<File[]>([...props.fileList])
    const actualType = computed(() => props.drag ? 'dropzone' : props.type)
    const handle = (list: FileList | null) => { if (!list) return; const incoming = [...list]; if (props.limit && files.value.length + incoming.length > props.limit) { emit('exceed', incoming, files.value); return } const accepted = incoming.filter(file => !props.maxSize || file.size <= props.maxSize); const rejected = incoming.filter(file => props.maxSize && file.size > props.maxSize); files.value = props.multiple ? [...files.value, ...accepted] : accepted.slice(0, 1); if (accepted.length) emit('change', accepted, files.value); if (rejected.length) emit('reject', rejected) }
    const remove = (file: File) => { files.value = files.value.filter(item => item !== file); emit('remove', file, files.value) }
    return () => h('div', { class: ['pl-upload-wrap', `pl-upload-wrap--${actualType.value}`], style: formControlStyle(props) }, [h('label', { class: [...formControlClasses('pl-upload', props), `pl-upload--${actualType.value}`, { 'pl-is-disabled': props.disabled }] }, [h('input', { type: 'file', accept: props.accept, multiple: props.multiple, disabled: props.disabled, onChange: (e: Event) => handle((e.target as HTMLInputElement).files) }), ...(slots.trigger?.() ?? slots.default?.() ?? [slots.icon?.() ?? h(actualType.value === 'picture-card' ? ImagePlus : UploadCloud, { size: actualType.value === 'button' ? 17 : 28 }), props.buttonText ? h('strong', props.buttonText) : null, props.tip ? h('span', props.tip) : null])]), props.showFileList && files.value.length ? h('ul', { class: 'pl-upload__list' }, files.value.map(file => h('li', [h('button', { type: 'button', class: 'pl-upload__filename', onClick: () => emit('preview', file) }, slots.file?.({ file }) ?? file.name), h('button', { type: 'button', class: 'pl-upload__remove', 'aria-label': locale.value.aria.remove(file.name), onClick: () => remove(file) }, h(X, { size: 14 }))]))) : null])
  }
})
