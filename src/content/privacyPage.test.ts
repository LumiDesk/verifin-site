import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { zh } from './locales/zh'

// 静态隐私页（public/privacy.html）是给应用商店与爬虫直接抓取的纯 HTML 版本，
// 不经过前端路由与 JS 渲染。它和中文隐私政策是同一份内容的两个出口，
// 这里做一致性校验，避免只改一处导致商店里的政策与实际政策不一致。
const html = readFileSync(resolve(process.cwd(), 'public/privacy.html'), 'utf8')
const compact = (value: string | null | undefined) => (value ?? '').replace(/\s+/g, '')

describe('static privacy page', () => {
  const document = new DOMParser().parseFromString(html, 'text/html')
  const sections = Array.from(document.querySelectorAll('section'))
  const policy = zh.legal.privacy

  it('mirrors the Chinese privacy policy', () => {
    expect(sections).toHaveLength(policy.sections.length)

    policy.sections.forEach((section, index) => {
      const element = sections[index]!
      expect(compact(element.querySelector('h2')?.textContent)).toBe(compact(section.heading))
      expect(compact(element.textContent)).toContain(compact(section.body))
    })
  })

  it('renders without JavaScript because store link checkers do not run scripts', () => {
    expect(html).not.toMatch(/<script/i)
    expect(compact(document.querySelector('.intro')?.textContent)).toBe(compact(policy.intro))
  })
})
