import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { baseComponentManifests } from '../../packages/ui/src/manifest.ts'

const here = dirname(fileURLToPath(import.meta.url))
const componentsDir = resolve(here, '../components')
const englishComponentsDir = resolve(here, '../en/components')
const publicAiDir = resolve(here, '../public/ai')
mkdirSync(componentsDir, { recursive: true })
mkdirSync(englishComponentsDir, { recursive: true })
mkdirSync(publicAiDir, { recursive: true })

for (const item of baseComponentManifests) {
  const page = `---\nlayout: page\ntitle: ${item.name} ${item.title}\ndescription: ${item.description}\noutline: [2, 3]\n---\n\n<ComponentDetail name="${item.name}" />\n`
  writeFileSync(resolve(componentsDir, `${item.slug}.md`), page)
  const englishPage = `---\nlayout: page\ntitle: ${item.name}\ndescription: ${item.name} component usage, examples and API reference\noutline: [2, 3]\n---\n\n<ComponentDetail name="${item.name}" />\n`
  writeFileSync(resolve(englishComponentsDir, `${item.slug}.md`), englishPage)
}

writeFileSync(resolve(publicAiDir, 'base-components.json'), JSON.stringify({
  schemaVersion: '1.0.0',
  library: '@polaris/ui',
  conventions: {
    model: 'All controllable inputs use modelValue and update:modelValue.',
    inputEvents: 'Use input for incremental input and change for committed user changes.',
    openState: 'All controllable overlays use modelValue, update:modelValue and openChange.',
    placement: 'Use placement for floating or edge direction; side is a deprecated compatibility alias.',
    close: 'Use closable and close for dismissible content; removable and remove are deprecated compatibility aliases.',
    sizing: 'Use size with small, medium or large; the default is medium.',
    slots: 'Use role-based slot names: title, description, prefix, suffix, action, footer, trigger, item, option, empty and loading.',
    styling: 'Use semantic variants and design tokens; do not override internal classes.',
    imports: "Import public components from '@polaris/ui'.",
    composition: 'Prefer base components first; use business components only for domain semantics.',
    locale: 'Built-in component copy comes from ConfigProvider. Use zhCN or enUS; product copy stays in the application i18n layer.'
  },
  components: baseComponentManifests
}, null, 2))

writeFileSync(resolve(here, '../public/llms.txt'), `# Polaris Design\n\nPolaris Design is an AI-friendly Vue 3 component library.\n\n## Canonical resources\n- Component catalog: /components/\n- English documentation: /en/\n- Machine-readable base component manifest: /ai/base-components.json\n- AI usage guide: /ai/\n\n## Rules\n1. Import components from @polaris/ui.\n2. Use v-model; public form controls use modelValue/update:modelValue.\n3. Overlays use openChange and placement; dismissible content uses closable and close.\n4. Prefer documented variants and tokens over internal CSS overrides.\n5. Read recommended and avoid usage rules before selecting a component.\n6. Business components are a separate layer and should encode domain meaning.\n7. Configure built-in component copy with ConfigProvider and zhCN/enUS; keep business copy in the application i18n layer.\n`)

console.log(`generated ${baseComponentManifests.length} component pages in zh-CN/en-US and AI resources`)
