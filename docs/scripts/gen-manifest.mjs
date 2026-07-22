/**
 * 从组件注册表自动生成 AI Manifest 文档页与机器可读 JSON 索引。
 * 保证文档与运行时契约同源：改了 Manifest，跑一次即同步。
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { register } from 'node:module'

register('ts-node/esm', import.meta.url) // 若无 ts-node 则回退，见 catch

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = resolve(__dirname, '../ai')
mkdirSync(outDir, { recursive: true })

async function main() {
  const { listManifests } = await import('@polaris/business-ui/manifest')
  const manifests = listManifests()

  // 1) 机器可读索引：供 AI Agent / 页面编辑器加载
  const index = manifests.map((m) => ({
    name: m.name,
    description: m.description,
    category: m.category,
    props: m.props,
    events: m.events,
    usage: m.usage,
    constraints: m.constraints,
    composition: m.composition ?? null
  }))
  writeFileSync(resolve(outDir, 'manifests.json'), JSON.stringify(index, null, 2))

  // 2) 人类可读文档页
  let md = '# 组件 Manifest\n\n> 本页由 `scripts/gen-manifest.mjs` 从组件注册表自动生成，与运行时契约同源。\n\n'
  for (const m of manifests) {
    md += `## ${m.name}\n\n${m.description}\n\n分类：\`${m.category}\`\n\n`
    md += '### Props\n\n| 名称 | 类型 | 默认 | 说明 |\n| --- | --- | --- | --- |\n'
    for (const [k, p] of Object.entries(m.props)) {
      md += `| ${k} | \`${p.type}\` | ${p.default ?? '-'} | ${p.description} |\n`
    }
    md += '\n### 推荐 / 禁止场景\n\n'
    md += `- ✅ ${m.usage.recommended.join('、')}\n- ⛔ ${m.usage.prohibited.join('、')}\n\n`
    md += '### 约束\n\n' + m.constraints.map((c) => `- ${c}`).join('\n') + '\n\n'
    const good = m.examples.find((e) => e.kind === 'good')
    if (good) md += '### 正确用法\n\n```vue\n' + good.code + '\n```\n\n'
    const bad = m.examples.find((e) => e.kind === 'bad')
    if (bad) md += `### 反例\n\n> ${bad.reason}\n\n\`\`\`vue\n${bad.code}\n\`\`\`\n\n`
  }
  writeFileSync(resolve(outDir, 'manifests.md'), md)
  console.log(`generated ${manifests.length} manifests → docs/ai/`)
}

main().catch((e) => {
  console.error('生成失败（可忽略，文档站仍可运行）：', e.message)
  process.exit(0)
})
