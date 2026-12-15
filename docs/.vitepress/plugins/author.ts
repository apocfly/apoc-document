import MarkdownIt from "markdown-it";
import { resolvePerson } from "../realnames.ts";

const pageAuthorDefaults = {
    root: {
        label: '作者'
    },
    en: {
        label: 'Author'
    }
}

type PageAuthorLocale = keyof typeof pageAuthorDefaults
type LocalizedValue = string | string[] | false | Record<string, string | string[] | false>

const escapeHtml = (value: string) =>
    value.replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')

const getPageAuthorLocale = (relativePath?: string): PageAuthorLocale => {
    const firstSegment = relativePath?.split('/')[0] as PageAuthorLocale | undefined

    return firstSegment && firstSegment in pageAuthorDefaults ? firstSegment : 'root'
}

const getLocalizedValue = (
    value: LocalizedValue | undefined,
    locale: PageAuthorLocale,
    fallback: string | string[] | false
) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        return value[locale] ?? value.root ?? fallback
    }

    return value ?? fallback
}

// 未手动填写作者时，回退为修订记录中的编辑者，按出现顺序去重
const getRevisionAuthors = (frontmatter?: Record<string, unknown>) => {
    const revisions = frontmatter?.revisions

    if (!Array.isArray(revisions)) {
        return []
    }

    const authors: string[] = []

    for (const revision of revisions) {
        if (!revision || typeof revision !== 'object') {
            continue
        }

        const editors = (revision as Record<string, unknown>).editor
        const items = Array.isArray(editors) ? editors : typeof editors === 'string' ? [editors] : []

        for (const item of items) {
            const name = resolvePerson(String(item)).trim()

            if (name && !authors.includes(name)) {
                authors.push(name)
            }
        }
    }

    return authors
}

export const authorPlugin = (md: MarkdownIt) => {
    md.core.ruler.before('anchor', 'page_author', (state) => {
        const locale = getPageAuthorLocale(state.env.relativePath)
        const defaults = pageAuthorDefaults[locale]
        const frontmatter = state.env.frontmatter as Record<string, unknown> | undefined
        const author = getLocalizedValue(frontmatter?.author as LocalizedValue | undefined, locale, false)

        if (author === false && frontmatter?.author === false) {
            return
        }

        const authors = author ? (Array.isArray(author) ? author.map(resolvePerson) : [resolvePerson(author)]) : getRevisionAuthors(frontmatter)

        if (!authors.length) {
            return
        }

        const authorText = authors.join(', ')
        const labelText = `${defaults.label}：`

        for (let index = 0; index < state.tokens.length; index++) {
            const token = state.tokens[index]

            if (token.type !== 'heading_open' || token.tag !== 'h1') {
                continue
            }

            const closeTokenIndex = index + 2

            if (state.tokens[closeTokenIndex]?.type !== 'heading_close') {
                return
            }

            token.attrJoin('class', 'has-page-title-meta')

            const authorToken = new state.Token('html_block', '', 0)
            authorToken.content = `<div class="page-title-meta"><span class="page-title-author">${escapeHtml(labelText)}${escapeHtml(authorText)}</span></div>\n`

            state.tokens.splice(closeTokenIndex + 1, 0, authorToken)
            return
        }
    })
}
