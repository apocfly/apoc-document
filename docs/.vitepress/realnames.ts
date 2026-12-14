// CID 与 RealName 映射，新增贡献者或改名时在此维护
export const realNames: Record<string, string> = {
    '0407': 'Maxwell Wang',
    '2229': 'Evison Zhang',
    '2352': 'Junyu Yan',
    '5259': 'Zhen Lu',
    '5516': 'Yiheng Gui',
    '7086': 'Zirui Xu'
}

const formatCid = (cid: string) => {
    const name = realNames[cid]

    if (!name) {
        throw new Error(`Unknown CID in frontmatter: ${cid}`)
    }

    return `${name} (${cid})`
}

export const resolvePerson = (value: unknown) => {
    const text = String(value).trim()

    return /^\d+$/.test(text) ? formatCid(text) : text
}
