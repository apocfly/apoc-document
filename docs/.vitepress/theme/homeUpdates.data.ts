import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createContentLoader } from 'vitepress'

export interface HomeUpdate {
    title: string
    url: string
    date: string
    description: string
}

interface UpdateDetail {
    date: string
    description: string
}

interface SortableUpdate extends HomeUpdate {
    sortKey: number
}

interface GitUpdateCache {
    head: string
    updates: Map<string, UpdateDetail | undefined>
}

const docsDir = fileURLToPath(new URL('../../', import.meta.url))
const commitPrefix = /^(?:feat|fix|docs|refactor|chore|build|style|test|perf|ci)(?:\([^)]*\))?!?\s*[:：]\s*/i
// 同一 HEAD 内跨热重载复用 Git 查询结果，HEAD 变化时整体失效
let gitUpdateCache: GitUpdateCache | undefined

const toSortKey = (date: string) => Number(date.replaceAll('-', ''))

const getPagePath = (url: string) => {
    let path = decodeURIComponent(url).replace(/^\/+/, '').replace(/\.html$/, '')

    if (!path || path.endsWith('/')) {
        path += 'index'
    }

    return `${path}.md`
}

// Git 记录每次实际改动，不依赖页面是否维护修订记录
const getGitUpdate = (path: string): UpdateDetail | undefined => {
    try {
        const output = execFileSync('git', [
            'log',
            '-1',
            '--follow',
            '--diff-filter=AM',
            '--format=%as%x00%s',
            '--',
            path
        ], {
            cwd: docsDir,
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
            windowsHide: true
        }).trim()
        const separator = output.indexOf('\0')

        if (separator === -1) {
            return undefined
        }

        const date = output.slice(0, separator)
        const subject = output.slice(separator + 1).trim()
        const description = subject.replace(commitPrefix, '').trim()

        return /^\d{4}-\d{2}-\d{2}$/.test(date) && description
            ? { date, description }
            : undefined
    } catch {
        return undefined
    }
}

const getGitHead = () => {
    try {
        return execFileSync('git', ['rev-parse', 'HEAD'], {
            cwd: docsDir,
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
            windowsHide: true
        }).trim()
    } catch {
        return undefined
    }
}

const createGitUpdateReader = () => {
    const head = getGitHead()

    if (!head) {
        return getGitUpdate
    }

    let cache = gitUpdateCache

    if (cache?.head !== head) {
        cache = { head, updates: new Map() }
        gitUpdateCache = cache
    }

    return (path: string) => {
        if (!cache.updates.has(path)) {
            cache.updates.set(path, getGitUpdate(path))
        }

        return cache.updates.get(path)
    }
}

const parseRevisionDate = (value: unknown) => {
    if (typeof value !== 'string') {
        return undefined
    }

    const parts = value.match(/\d+/g)

    if (!parts || parts.length < 3) {
        return undefined
    }

    const [year, month, day] = parts.map(Number)

    if (month < 1 || month > 12 || day < 1 || day > 31) {
        return undefined
    }

    const pad = (part: number) => String(part).padStart(2, '0')

    return `${year}-${pad(month)}-${pad(day)}`
}

const getRevisionUpdate = (value: unknown): UpdateDetail | undefined => {
    if (!Array.isArray(value)) {
        return undefined
    }

    let latest: UpdateDetail | undefined

    for (const revision of value) {
        if (!revision || typeof revision !== 'object') {
            continue
        }

        const { date, description } = revision as Record<string, unknown>
        const normalizedDate = parseRevisionDate(date)

        if (!normalizedDate || (latest && toSortKey(normalizedDate) <= toSortKey(latest.date))) {
            continue
        }

        latest = {
            date: normalizedDate,
            description: typeof description === 'string' ? description : ''
        }
    }

    return latest
}

const getTitle = (source: string | undefined, frontmatter: Record<string, unknown>, url: string) => {
    const heading = source?.match(/^#\s+(.+)$/m)?.[1]
    const frontmatterTitle = typeof frontmatter.title === 'string' ? frontmatter.title : undefined

    return heading?.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim()
        || frontmatterTitle
        || url
}

export default createContentLoader('**/*.md', {
    includeSrc: true,
    transform(pages) {
        const updates: SortableUpdate[] = []
        const getUpdate = createGitUpdateReader()

        for (const page of pages) {
            if (page.url === '/' || page.url === '/index.html') {
                continue
            }

            const detail = getUpdate(getPagePath(page.url))
                ?? getRevisionUpdate(page.frontmatter.revisions)

            if (!detail) {
                continue
            }

            updates.push({
                ...detail,
                sortKey: toSortKey(detail.date),
                title: getTitle(page.src, page.frontmatter, page.url),
                url: page.url
            })
        }

        return updates
            .sort((left, right) => right.sortKey - left.sortKey || left.title.localeCompare(right.title, 'zh-CN'))
            .slice(0, 4)
            .map((update) => ({
                title: update.title,
                url: update.url,
                date: update.date,
                description: update.description
            }))
    }
})
