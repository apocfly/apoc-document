import MarkdownIt from "markdown-it";

type RevisionEntry = {
    version?: string
    date?: string
    description?: string
    editor?: string
}

const revisionLabels: Record<string, Record<string, string>> = {
    root: {
        title: '修订记录',
        version: '版本',
        date: '时间',
        description: '描述',
        editor: '编者'
    },
    en: {
        title: 'Revision history',
        version: 'Version',
        date: 'Date',
        description: 'Description',
        editor: 'Editor'
    }
}

const escapeHtml = (value: string) =>
    value.replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')

const getLocale = (relativePath?: string) => {
    const firstSegment = relativePath?.split('/')[0]

    return firstSegment && firstSegment in revisionLabels ? firstSegment : 'root'
}

// 版本日期写法不统一，统一按 年/月/日 解析后倒序，解析失败时保持原有顺序
const parseDate = (value: string) => {
    const parts = value.match(/\d+/g)

    if (!parts || parts.length < 3) {
        return undefined
    }

    const [year, month, day] = parts.map(Number)

    return year * 10000 + month * 100 + day
}

const normalizeRevisions = (value: unknown): RevisionEntry[] => {
    if (!Array.isArray(value)) {
        return []
    }

    return value
        .filter((entry): entry is RevisionEntry => !!entry && typeof entry === 'object')
        .map((entry) => ({
            version: entry.version === undefined ? '' : String(entry.version),
            date: entry.date === undefined ? '' : String(entry.date),
            description: entry.description === undefined ? '' : String(entry.description),
            editor: entry.editor === undefined ? '' : String(entry.editor)
        }))
        .filter((entry) => entry.version || entry.date || entry.description || entry.editor)
        .sort((a, b) => {
            const left = parseDate(a.date)
            const right = parseDate(b.date)

            if (left === undefined || right === undefined) {
                return 0
            }

            return right - left
        })
}

const renderTable = (entries: RevisionEntry[], labels: Record<string, string>) => {
    const head = ['version', 'date', 'description', 'editor']
        .map((key) => `<th>${labels[key]}</th>`)
        .join('')

    const body = entries.map((entry) => {
        const cells = [entry.version, entry.date, entry.description, entry.editor]
            .map((cell, index) => `<td${index === 2 ? ' class="page-revisions-description"' : ''}>${escapeHtml(cell ?? '')}</td>`)
            .join('')

        return `<tr>${cells}</tr>`
    }).join('')

    return `<details class="page-revisions" open><summary>${labels.title}</summary><div class="page-revisions-body"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div></details>\n`
}

export const revisionPlugin = (md: MarkdownIt) => {
    md.core.ruler.before('anchor', 'page_revisions', (state) => {
        const entries = normalizeRevisions(state.env.frontmatter?.revisions)

        if (!entries.length) {
            return
        }

        const labels = revisionLabels[getLocale(state.env.relativePath)]

        for (let index = 0; index < state.tokens.length; index++) {
            const token = state.tokens[index]

            if (token.type !== 'heading_open' || token.tag !== 'h1') {
                continue
            }

            const closeTokenIndex = index + 2

            if (state.tokens[closeTokenIndex]?.type !== 'heading_close') {
                return
            }

            // 标题元信息（作者、效力层级）之后插入，标题区保持紧凑
            let insertIndex = closeTokenIndex + 1

            while (state.tokens[insertIndex]?.type === 'html_block' && state.tokens[insertIndex].content.includes('page-title-meta')) {
                insertIndex++
            }

            const revisionToken = new state.Token('html_block', '', 0)
            revisionToken.content = renderTable(entries, labels)

            state.tokens.splice(insertIndex, 0, revisionToken)
            return
        }
    })
}
