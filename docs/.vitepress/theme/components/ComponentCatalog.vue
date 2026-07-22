<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { baseComponentCategories, baseComponentManifests } from '@polaris/ui/manifest'
import ComponentPreview from './ComponentPreview.vue'

const query = ref('')
const category = ref('all')
const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
const prefix = computed(() => isEn.value ? '/en' : '')
const englishCategories: Record<string, string> = {
  all: 'All', action: 'Actions', form: 'Form', 'data-display': 'Data Display', navigation: 'Navigation',
  feedback: 'Feedback', overlay: 'Overlay', disclosure: 'Disclosure', layout: 'Layout'
}
const categoryLabel = (value: string, fallback?: string) => isEn.value ? englishCategories[value] ?? value : fallback ?? value
const description = (item: { name: string; description: string }) => isEn.value
  ? `A typed and accessible ${item.name} component built on the shared Polaris visual contract.`
  : item.description
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return baseComponentManifests.filter((item) => {
    const inCategory = category.value === 'all' || item.category === category.value
    const matches = !q || [item.name, item.title, item.description, description(item), ...item.tags].join(' ').toLowerCase().includes(q)
    return inCategory && matches
  })
})
</script>

<template>
  <div class="pl-catalog">
    <header class="pl-catalog-hero">
      <div class="pl-catalog-kicker">Foundation · {{ baseComponentManifests.length }} components</div>
      <h1>{{ isEn ? 'Foundation Components' : '基础组件' }}</h1>
      <p>{{ isEn ? 'From actions and forms to overlays and feedback. Every component includes a consistent API, live preview, typed props and machine-readable guidance.' : '从操作、表单到浮层和反馈。每个组件都有统一 API、真实预览、完整 Props 和 AI 可读使用约束。' }}</p>
    </header>
    <div class="pl-catalog-toolbar">
      <label class="pl-catalog-search"><span>⌕</span><input v-model="query" type="search" :placeholder="isEn ? 'Search components, use cases or tags…' : '搜索组件、用途或标签…'" /><kbd>⌘ K</kbd></label>
      <div class="pl-catalog-filters" role="tablist" :aria-label="isEn ? 'Component categories' : '组件分类'"><button v-for="item in baseComponentCategories" :key="item.value" type="button" :class="{ active: category === item.value }" @click="category = item.value">{{ categoryLabel(item.value, item.label) }}</button></div>
    </div>
    <div class="pl-catalog-meta"><span>{{ isEn ? `${filtered.length} results` : `${filtered.length} 个结果` }}</span><span>Stable · TypeScript · Reka UI</span></div>
    <div v-if="filtered.length" class="pl-catalog-grid">
      <a v-for="item in filtered" :key="item.name" class="pl-catalog-card" :href="`${prefix}/components/${item.slug}`">
        <div class="pl-catalog-card__preview"><ComponentPreview :name="item.name" compact /></div>
        <div class="pl-catalog-card__body"><div><h2>{{ item.name }}</h2><span v-if="!isEn">{{ item.title }}</span></div><p>{{ description(item) }}</p><footer><span>{{ categoryLabel(item.category, baseComponentCategories.find((entry) => entry.value === item.category)?.label) }}</span><i>→</i></footer></div>
      </a>
    </div>
    <div v-else class="pl-catalog-empty"><strong>{{ isEn ? 'No matching components' : '没有匹配的组件' }}</strong><p>{{ isEn ? 'Try a shorter query or switch to All.' : '试试更短的关键词，或切换到“全部”。' }}</p></div>
  </div>
</template>
