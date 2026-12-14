import MarkdownIt from "markdown-it";

// 文件效力层级，代码与 docs/general/department.md 第二节的划分保持一致
const effectLevels: Record<string, { code: string, name: string }> = {
    '1': { code: 'L1', name: '平台基础规范' },
    '2': { code: 'L2', name: '领域相关规则' },
    '3': { code: 'L3', name: '运行程序文件' },
    '4': { code: 'L4', name: '说明与教程类' }
}

const effectNames: Record<string, string> = {
    root: '效力层级',
    en: 'Effect level'
}

const escapeHtml = (value: string) =>
    value.replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')

const getLocale = (relativePath?: string) => {
    const firstSegment = relativePath?.split('/')[0]

    return firstSegment && firstSegment in effectNames ? firstSegment : 'root'
}

const resolveEffect = (value: unknown) => {
    if (typeof value === 'number' || typeof value === 'string') {
        const level = String(value).trim()
        const entry = effectLevels[level]

        if (entry) {
            return { level, code: entry.code, text: `${entry.code} · ${entry.name}` }
        }
    }

    return false
}

export const effectPlugin = (md: MarkdownIt) => {
    md.core.ruler.before('anchor', 'page_effect', (state) => {
        const effect = resolveEffect(state.env.frontmatter?.effect)

        if (!effect) {
            return
        }

        const label = `${effectNames[getLocale(state.env.relativePath)]}：`
        const span = `<span class="page-title-effect" data-effect="${effect.level}" data-code="${effect.code}">${escapeHtml(label)}${escapeHtml(effect.text)}</span>`

        for (let index = 0; index < state.tokens.length; index++) {
            const token = state.tokens[index]

            if (token.type !== 'heading_open' || token.tag !== 'h1') {
                continue
            }

            const closeTokenIndex = index + 2

            if (state.tokens[closeTokenIndex]?.type !== 'heading_close') {
                return
            }

            // 作者插件已生成同一行的元信息容器时就并入其中，避免另起一行
            for (let cursor = closeTokenIndex + 1; cursor < state.tokens.length; cursor++) {
                const metaToken = state.tokens[cursor]

                if (metaToken.type === 'heading_open') {
                    break
                }

                if (metaToken.type === 'html_block' && metaToken.content.includes('page-title-meta')) {
                    metaToken.content = metaToken.content.replace('</div>', `${span}</div>`)
                    return
                }
            }

            token.attrJoin('class', 'has-page-title-meta')

            const effectToken = new state.Token('html_block', '', 0)
            effectToken.content = `<div class="page-title-meta">${span}</div>\n`

            state.tokens.splice(closeTokenIndex + 1, 0, effectToken)
            return
        }
    })
}
