<script setup lang="ts">
import { computed } from 'vue'
import { getBaseComponentManifest } from '@polaris/ui/manifest'
import ComponentDemoRenderer from './ComponentDemoRenderer.vue'
import { getComponentExamples } from './componentExamples'

const props = withDefaults(defineProps<{ name: string; compact?: boolean; exampleKey?: string }>(), { exampleKey: 'basic' })
const manifest = computed(() => getBaseComponentManifest(props.name))
const examples = computed(() => manifest.value ? getComponentExamples(manifest.value) : [])
const example = computed(() => examples.value.find((item) => item.key === props.exampleKey) ?? examples.value[0])
</script>

<template>
  <div v-if="example" class="pl-component-preview" :class="{ 'pl-component-preview--compact': compact }">
    <div v-if="example.kind === 'gallery'" class="pl-preview-gallery">
      <article v-for="(preview, index) in example.cases" :key="`${example.key}-${index}`" class="pl-preview-gallery__item">
        <span>{{ preview.label }}</span>
        <ComponentDemoRenderer :key="`${name}-${example.key}-${index}`" :name="name" :preview="preview" />
      </article>
    </div>
    <section v-else-if="example.kind === 'scenario'" class="pl-business-demo">
      <header class="pl-business-demo__header">
        <small>{{ example.scene?.eyebrow }}</small>
        <strong>{{ example.scene?.title }}</strong>
        <p>{{ example.scene?.description }}</p>
      </header>
      <div class="pl-business-demo__content">
        <ComponentDemoRenderer :key="`${name}-${example.key}`" :name="name" :preview="example.cases[0]" />
      </div>
    </section>
    <div v-else class="pl-preview-basic">
      <ComponentDemoRenderer :key="`${name}-${example.key}`" :name="name" :preview="example.cases[0]" />
    </div>
  </div>
</template>
