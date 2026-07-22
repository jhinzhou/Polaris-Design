<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { Alert, Badge, Button, Card, Checkbox, Input, Progress, Select, Switch, Tabs } from '@polaris/ui'

const email = ref('design@polaris.dev')
const role = ref('designer')
const subscribed = ref(true)
const agreed = ref(true)
const activeTab = ref('preview')
const roles = [
  { label: 'Product designer', value: 'designer' },
  { label: 'Frontend engineer', value: 'engineer' },
  { label: 'AI agent', value: 'agent' }
]
</script>

<template>
  <main class="pl-home">
    <section class="pl-home-hero">
      <div class="pl-home-hero__copy">
        <div class="pl-home-eyebrow"><span class="pl-home-eyebrow__pulse" /> Polaris UI · Vue 3</div>
        <h1>A complete, reliable<br /><em>foundation library</em></h1>
        <p>77 Vue 3 components powered by Reka UI primitives. Shadcn-inspired styling, shared Design Tokens, complete types and accessible behavior.</p>
        <div class="pl-home-actions">
          <a class="pl-home-button pl-home-button--primary" :href="withBase('/en/guide/')">Get started <span>→</span></a>
          <a class="pl-home-button" :href="withBase('/en/components/')">Browse 77 components</a>
        </div>
        <div class="pl-home-proof">
          <span><strong>77</strong> Components</span><i />
          <span><strong>8</strong> Categories</span><i />
          <span><strong>100%</strong> TypeScript</span>
        </div>
      </div>

      <div class="pl-home-hero__stage" aria-label="Polaris component preview">
        <div class="pl-stage-window">
          <div class="pl-stage-toolbar">
            <span class="pl-stage-dot" /><span class="pl-stage-dot" /><span class="pl-stage-dot" />
            <div class="pl-stage-path">polaris.design/components/form</div>
            <Badge variant="secondary">Live</Badge>
          </div>
          <div class="pl-stage-body">
            <Tabs v-model="activeTab" :items="[{ value: 'preview', label: 'Preview' }, { value: 'code', label: 'Code' }]" variant="pill">
              <template #preview>
                <Card title="Create workspace" description="Give your team a clear, consistent starting point." padding="large">
                  <div class="pl-stage-form">
                    <label>Work email</label><Input v-model="email" type="email" />
                    <label>Your role</label><Select v-model="role" :options="roles" />
                    <div class="pl-stage-inline"><Checkbox v-model="agreed" label="Product updates" /><Switch v-model="subscribed" /></div>
                    <Button block>Create workspace</Button>
                  </div>
                </Card>
              </template>
              <template #code><pre class="pl-stage-code"><code>&lt;Card title="Create workspace"&gt;
  &lt;Input v-model="email" /&gt;
  &lt;Select v-model="role" :options="roles" /&gt;
  &lt;Button block&gt;Create workspace&lt;/Button&gt;
&lt;/Card&gt;</code></pre></template>
            </Tabs>
          </div>
        </div>
        <div class="pl-stage-float pl-stage-float--top"><span>props</span><strong>Predictable types</strong><small>modelValue · disabled · error</small></div>
        <div class="pl-stage-float pl-stage-float--bottom"><Progress :value="100" /><strong>AI contract ready</strong></div>
      </div>
    </section>

    <section class="pl-home-section pl-home-section--intro">
      <div><span class="pl-home-kicker">A complete foundation</span><h2>Composable components,<br />not isolated controls.</h2></div>
      <p>Every component shares naming, state, theming and accessibility conventions. A reliable foundation keeps business components small and domain-focused.</p>
    </section>

    <section class="pl-home-bento">
      <article class="pl-bento pl-bento--large">
        <div class="pl-bento__meta"><span>01</span><Badge variant="outline">shadcn style</Badge></div>
        <h3>Restrained, not plain</h3><p>Neutral surfaces, precise borders, soft shadows and visible focus rings create a durable product language.</p>
        <div class="pl-bento__demo pl-bento__demo--buttons"><Button>Primary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button></div>
      </article>
      <article class="pl-bento"><div class="pl-bento__meta"><span>02</span></div><h3>Token driven</h3><p>Color, density, radius and control dimensions change through one typed token system.</p><div class="pl-token-orbits"><i /><i /><i /><span>Tokens</span></div></article>
      <article class="pl-bento"><div class="pl-bento__meta"><span>03</span></div><h3>Accessible primitives</h3><p>Reka UI handles focus, keyboard navigation, portals and ARIA.</p><Alert status="success" title="Keyboard ready">Tab · Enter · Esc · Arrow</Alert></article>
      <article class="pl-bento pl-bento--wide"><div class="pl-bento__copy"><div class="pl-bento__meta"><span>04</span><Badge variant="success">AI friendly</Badge></div><h3>Documentation is data</h3><p>Component selection, props, constraints and examples share the same machine-readable manifest.</p></div><div class="pl-manifest-card"><div><span>component</span><strong>"Button"</strong></div><div><span>category</span><strong>"action"</strong></div><div><span>status</span><strong>"stable"</strong></div><div><span>props</span><strong>{ 6 fields }</strong></div></div></article>
    </section>

    <section class="pl-home-cta"><span>Ready to build consistent products?</span><h2>Start with the foundation</h2><div><a class="pl-home-button pl-home-button--inverse" :href="withBase('/en/components/')">View components</a><a class="pl-home-button pl-home-button--ghost" :href="withBase('/en/ai/')">Read the AI contract</a></div></section>
  </main>
</template>
