<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { Alert, Badge, Button, Card, Checkbox, Input, Progress, Select, Switch, Table, Tabs } from '@polaris/ui'

const email = ref('design@polaris.dev')
const role = ref('designer')
const subscribed = ref(true)
const agreed = ref(true)
const activeTab = ref('preview')
const roles = [
  { label: '产品设计师', value: 'designer' },
  { label: '前端工程师', value: 'engineer' },
  { label: 'AI Agent', value: 'agent' }
]
const tableColumns = [
  { key: 'name', title: '组件' }, { key: 'status', title: '状态' }, { key: 'coverage', title: 'AI 契约', align: 'right' as const }
]
const tableRows = [
  { name: 'Button', status: 'Stable', coverage: '100%' },
  { name: 'Select', status: 'Stable', coverage: '100%' },
  { name: 'Dialog', status: 'Stable', coverage: '100%' }
]
</script>

<template>
  <main class="pl-home">
    <section class="pl-home-hero">
      <div class="pl-home-hero__copy">
        <div class="pl-home-eyebrow"><span class="pl-home-eyebrow__pulse" /> Polaris UI · Vue 3</div>
        <h1>一套完整、可靠的<br /><em>基础组件库</em></h1>
        <p>77 个 Vue 3 基础组件，复杂交互基于 Reka UI。shadcn 风格、统一 Design Token、完整类型与无障碍支持。</p>
        <div class="pl-home-actions">
          <a class="pl-home-button pl-home-button--primary" :href="withBase('/guide/')">开始使用 <span>→</span></a>
          <a class="pl-home-button" :href="withBase('/components/')">浏览 77 个组件</a>
        </div>
        <div class="pl-home-proof">
          <span><strong>77</strong> Components</span>
          <i />
          <span><strong>8</strong> Categories</span>
          <i />
          <span><strong>100%</strong> TypeScript</span>
        </div>
      </div>

      <div class="pl-home-hero__stage" aria-label="Polaris 组件预览">
        <div class="pl-stage-window">
          <div class="pl-stage-toolbar">
            <span class="pl-stage-dot" /><span class="pl-stage-dot" /><span class="pl-stage-dot" />
            <div class="pl-stage-path">polaris.design/components/form</div>
            <Badge variant="secondary">Live</Badge>
          </div>
          <div class="pl-stage-body">
            <Tabs v-model="activeTab" :items="[{ value: 'preview', label: 'Preview' }, { value: 'code', label: 'Code' }]" variant="pill">
              <template #preview>
                <Card title="创建工作区" description="为团队设置一个清晰、统一的起点。" padding="large">
                  <div class="pl-stage-form">
                    <label>工作邮箱</label><Input v-model="email" type="email" />
                    <label>你的角色</label><Select v-model="role" :options="roles" />
                    <div class="pl-stage-inline"><Checkbox v-model="agreed" label="接收产品更新" /><Switch v-model="subscribed" /></div>
                    <Button block>创建工作区</Button>
                  </div>
                </Card>
              </template>
              <template #code>
                <pre class="pl-stage-code"><code>&lt;Card title="创建工作区"&gt;
  &lt;Input v-model="email" /&gt;
  &lt;Select v-model="role" :options="roles" /&gt;
  &lt;Button block&gt;创建工作区&lt;/Button&gt;
&lt;/Card&gt;</code></pre>
              </template>
            </Tabs>
          </div>
        </div>
        <div class="pl-stage-float pl-stage-float--top"><span>props</span><strong>类型可预测</strong><small>modelValue · disabled · error</small></div>
        <div class="pl-stage-float pl-stage-float--bottom"><Progress :value="100" /><strong>AI contract ready</strong></div>
      </div>
    </section>

    <section class="pl-home-section pl-home-section--intro">
      <div><span class="pl-home-kicker">完整基础层</span><h2>不是一组零散控件，<br />而是一套可组合的系统。</h2></div>
      <p>每个组件共享相同的命名、状态、主题与无障碍基线。先把基础能力做好，业务组件才能真正轻、稳、可复用。</p>
    </section>

    <section class="pl-home-bento">
      <article class="pl-bento pl-bento--large">
        <div class="pl-bento__meta"><span>01</span><Badge variant="outline">shadcn style</Badge></div>
        <h3>克制，但不平淡</h3><p>中性表面、精准边界、柔和阴影和清楚的焦点环。视觉细节足够高级，也足够长期使用。</p>
        <div class="pl-bento__demo pl-bento__demo--buttons"><Button>Primary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button></div>
      </article>
      <article class="pl-bento">
        <div class="pl-bento__meta"><span>02</span></div><h3>令牌驱动</h3><p>颜色、密度、圆角和控件尺寸由一套 Token 实时联动。</p>
        <div class="pl-token-orbits"><i /><i /><i /><span>Tokens</span></div>
      </article>
      <article class="pl-bento">
        <div class="pl-bento__meta"><span>03</span></div><h3>无障碍原语</h3><p>基于 Reka UI 处理焦点、键盘导航、Portal 和 ARIA。</p>
        <Alert status="success" title="Keyboard ready">Tab · Enter · Esc · Arrow</Alert>
      </article>
      <article class="pl-bento pl-bento--wide">
        <div class="pl-bento__copy"><div class="pl-bento__meta"><span>04</span><Badge variant="success">AI friendly</Badge></div><h3>文档也是数据</h3><p>组件目录、Props、正确场景、禁用场景和代码示例都来自同一份 Manifest。AI 不需要猜应该用什么、参数怎么写。</p></div>
        <div class="pl-manifest-card"><div><span>component</span><strong>"Button"</strong></div><div><span>category</span><strong>"action"</strong></div><div><span>status</span><strong>"stable"</strong></div><div><span>props</span><strong>{ 6 fields }</strong></div></div>
      </article>
    </section>

    <section class="pl-home-section pl-home-section--catalog">
      <div><span class="pl-home-kicker">可验证的质量</span><h2>从组件外观，到机器契约。</h2><p>文档展示真实组件，不是截图；代码、Props 与清单随组件一起演进。</p></div>
      <div class="pl-home-table"><Table :columns="tableColumns" :data="tableRows"><template #cell-status><Badge variant="success">Stable</Badge></template><template #cell-coverage="{ value }"><strong>{{ value }}</strong></template></Table></div>
    </section>

    <section class="pl-home-cta"><span>准备好构建一致的产品了吗？</span><h2>从基础组件开始</h2><div><a class="pl-home-button pl-home-button--inverse" :href="withBase('/components/')">查看组件目录</a><a class="pl-home-button pl-home-button--ghost" :href="withBase('/ai/')">阅读 AI 契约</a></div></section>
  </main>
</template>
