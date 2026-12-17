import {defineConfig} from 'vitepress'
import type {MarkdownItAsync} from "markdown-it-async";
import footnote from 'markdown-it-footnote';
import {tooltipPlugin} from "./plugins/tooltip.ts";
import {authorPlugin} from "./plugins/author.ts";
import {effectPlugin} from "./plugins/effect.ts";
import {revisionPlugin} from "./plugins/revision.ts";

// 客户端与服务端构建可能并发初始化同一个渲染器，插件只注册一次
const configuredMarkdownRenderers = new WeakSet<MarkdownItAsync>()

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "Apoc Document",
    description: "A document website for apoc",
    ignoreDeadLinks: true,
    appearance: true,
    lastUpdated: true,
    cleanUrls: true,
    markdown: {
        math: true,
        config(md: MarkdownItAsync) {
            if (configuredMarkdownRenderers.has(md)) {
                return
            }
            configuredMarkdownRenderers.add(md)

            md.use(footnote);
            md.use(tooltipPlugin);
            md.use(authorPlugin);
            md.use(effectPlugin);
            md.use(revisionPlugin);
        }
    },
    head: [
        ['link', {rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon.png'}]
    ],
    themeConfig: {
        logo: "/logo.png",
        search: {
            provider: 'local',
            options: {
                locales: {
                    root: {
                        translations: {
                            button: {
                                buttonText: '搜索',
                                buttonAriaLabel: '搜索'
                            },
                            modal: {
                                displayDetails: '显示详细列表',
                                resetButtonTitle: '重置搜索',
                                backButtonTitle: '关闭搜索',
                                noResultsText: '没有结果',
                                footer: {
                                    selectText: '选择',
                                    selectKeyAriaLabel: '输入',
                                    navigateText: '导航',
                                    navigateUpKeyAriaLabel: '上箭头',
                                    navigateDownKeyAriaLabel: '下箭头',
                                    closeText: '关闭',
                                    closeKeyAriaLabel: 'Esc'
                                }
                            }
                        }
                    }
                }
            }
        },
        socialLinks: [
            {icon: 'github', link: 'https://github.com/apocfly/apoc-document'}
        ]
    },
    locales: {
        root: {
            label: '简体中文',
            lang: 'zh-CN',
            themeConfig: {
                darkModeSwitchLabel: "日夜切换",
                lightModeSwitchTitle: "浅色模式",
                darkModeSwitchTitle: "深色模式",
                sidebarMenuLabel: "菜单",
                returnToTopLabel: "返回顶部",
                langMenuLabel: "切换语言",
                externalLinkIcon: true,
                outline: {
                    level: [2, 3],
                    label: "目录"
                },
                nav: [
                    {text: '首页', link: '/'},
                    {text: '行为准则', link: '/general/coc'},
                    {text: '贡献者指南', link: '/about/contributing'}
                ],
                sidebar: [
                    {
                        text: '平台相关文件',
                        items: [
                            {text: '组织架构', link: '/general/department'},
                            {text: '行为准则', link: '/general/coc'},
                            {text: '管制员行为准则', link: '/general/coc-atc'},
                            {text: '管制员培训大纲', link: '/general/cto'}
                        ]
                    },
                    {
                        text: '使用教程',
                        items: [
                            {text: '模型库下载与安装', link: '/tutorial/model'},
                            {text: 'ApocClient安装使用教程', link: '/tutorial/apoc-client'},
                            {text: 'Swift安装使用教程', link: '/tutorial/swift'},
                            {text: 'AudioClient安装使用教程', link: '/tutorial/audio-client'},
                            {text: 'Teamspeak安装使用教程', link: '/tutorial/teamspeak'},
                            {text: 'ApocPlugin使用教程', link: '/tutorial/apoc-plugin'},
                            {text: 'ACDM系统使用教程', link: '/tutorial/acdm'},
                            {text: '飞行计划提交', link: '/tutorial/flightplan'},
                            {text: '航路查询', link: '/tutorial/route'},
                            {text: 'Hoppie DCL使用教程', link: '/tutorial/dcl'},
                            {text: '双人机组协同驾驶教程', link: '/tutorial/copilot'}
                        ]
                    },
                    {
                        text: '航空知识',
                        items: [
                            {text: 'RVSM空域', link: '/aviation/rvsm'},
                            {text: '航空器分类', link: '/aviation/aircraft-type'},
                            {text: '空域分类', link: '/aviation/airspace'},
                            {text: '飞行情报区', link: '/aviation/FIR'},
                            {text: '气压基准与高度表拨正程序', link: '/aviation/QNH'},
                            {text: '气象报文解读', link: '/aviation/metar'},
                            {text: '平行跑道运行', link: '/aviation/parallel-runway'},
                            {text: '应答机', link: '/aviation/squawk'},
                            {text: '航空器尾流间隔', link: '/aviation/turbulence'},
                            {text: '程序过渡点', link: '/aviation/via'},
                            {text: '陆空对话', link: '/aviation/airground'},
                            {text: '本场起落', link: '/aviation/local-training'}
                        ]
                    },
                    {
                        text: '技术文档',
                        items: [
                            {text: '语音系统概述', link: '/technical/voice'}
                        ]
                    },
                    {
                        text: '关于本项目',
                        items: [
                            {text: '贡献者指南', link: '/about/contributing'},
                            {text: '隐私政策', link: '/about/private-policy'}
                        ]
                    }
                ],
                docFooter: {
                    prev: '上一页',
                    next: '下一页'
                },
                footer: {
                    message: '本项目的全部文字在 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans">CC BY-NC-SA 4.0</a> 条款下提供，附加条款亦可能应用。保留所有未明示授予的权利。',
                    copyright: '仅供模拟飞行使用，请勿用于真实飞行。 Copyright © 2026-present Apocfly'
                },
                editLink: {
                    pattern: 'https://github.com/apocfly/apoc-document/tree/main/docs/:path',
                    text: '在 GitHub 上编辑此页面'
                },
                lastUpdated: {
                    text: '最后更新时间',
                    formatOptions: {
                        dateStyle: 'long',
                        timeStyle: 'long',
                        forceLocale: true
                    }
                }
            }
        }
    }
})
