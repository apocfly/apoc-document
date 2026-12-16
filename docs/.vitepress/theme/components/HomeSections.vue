<script setup lang="ts">
import {withBase} from 'vitepress'

interface SectionLink {
    text: string
    link: string
}

interface HomeSection {
    title: string
    description: string
    icon: string
    links: SectionLink[]
}

const sections: HomeSection[] = [
    {
        title: '平台规则',
        description: '了解平台组织架构，以及飞行员与管制员共同遵守的行为准则。',
        icon: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
        links: [
            {text: '行为准则', link: '/general/coc'},
            {text: '管制员行为准则', link: '/general/coc-atc'},
            {text: '组织架构', link: '/general/department'},
            {text: '管制员培训大纲', link: '/general/cto'}
        ]
    },
    {
        title: '使用教程',
        description: '从安装客户端到提交飞行计划，一步步开始你的模拟飞行。',
        icon: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
        links: [
            {text: 'ApocClient 安装', link: '/tutorial/apoc_client'},
            {text: 'Swift 安装', link: '/tutorial/swift'},
            {text: 'Teamspeak 安装', link: '/tutorial/teamspeak'},
            {text: '飞行计划提交', link: '/tutorial/flightplan'},
            {text: '航路查询', link: '/tutorial/route'}
        ]
    },
    {
        title: '航空知识',
        description: '结合模拟飞行场景，理解空域、气象与陆空通话中的常用概念。',
        icon: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
        links: [
            {text: '空域分类', link: '/aviation/airspace'},
            {text: '气象报文解读', link: '/aviation/metar'},
            {text: 'RVSM 空域', link: '/aviation/rvsm'},
            {text: '陆空对话', link: '/aviation/airground'}
        ]
    },
    {
        title: '技术文档',
        description: '了解 APOC 语音系统的设计思路与数据交换协议。',
        icon: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
        links: [
            {text: '语音系统概述', link: '/technical/voice'}
        ]
    }
]
</script>

<template>
    <section class="home-sections" aria-labelledby="home-sections-title">
        <div class="home-sections-head">
            <h2 id="home-sections-title">按主题浏览</h2>
        </div>

        <div class="home-sections-grid">
            <article v-for="section in sections" :key="section.title" class="home-section">
                <div class="home-section-head">
          <span class="home-section-icon" aria-hidden="true">
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                v-html="section.icon"
            />
          </span>
                    <h3>{{ section.title }}</h3>
                </div>
                <p class="home-section-description">{{ section.description }}</p>
                <ul class="home-section-links">
                    <li v-for="link in section.links" :key="link.link">
                        <a :href="withBase(link.link)">
                            {{ link.text }}
                            <span class="home-section-arrow" aria-hidden="true">
                <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                  <path d="M3 8h9"/>
                  <path d="m8 4 4 4-4 4"/>
                </svg>
              </span>
                        </a>
                    </li>
                </ul>
            </article>
        </div>
    </section>
</template>

<style scoped>
.home-sections {
    margin-top: 56px;
}

@media (max-width: 639px) {
    .home-sections {
        margin-top: 40px;
    }
}

.home-sections-head {
    margin-bottom: 24px;
}

.home-sections-head h2 {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.4;
}

.home-sections-head p {
    margin: 8px 0 0;
    color: var(--vp-c-text-2);
    font-size: 15px;
    line-height: 1.6;
}

.home-sections-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
}

@media (min-width: 640px) {
    .home-sections-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1280px) {
    .home-sections-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 20px;
    }
}

.home-section {
    display: flex;
    flex-direction: column;
    padding: 24px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 14px;
    background-color: var(--vp-c-bg-soft);
    transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.home-section:hover {
    border-color: var(--vp-c-brand-2);
    box-shadow: var(--vp-shadow-2);
    transform: translateY(-2px);
}

.home-section-head {
    display: flex;
    align-items: center;
    gap: 10px;
}

.home-section-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: var(--vp-c-brand-soft);
    color: var(--vp-c-brand-1);
}

.home-section-icon svg {
    width: 20px;
    height: 20px;
}

.home-section h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.4;
}

.home-section-description {
    margin: 14px 0 0;
    color: var(--vp-c-text-2);
    font-size: 14px;
    line-height: 1.65;
}

.home-section-links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    margin: 16px 0 0;
    padding: 0;
    list-style: none;
}

.home-section-links li {
    margin: 0;
    padding: 0;
}

.home-section-links a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 0;
    color: var(--vp-c-text-1);
    font-size: 14px;
    font-weight: 400;
    line-height: 1.5;
    text-decoration: none;
    transition: color 0.2s ease;
}

.home-section-arrow {
    display: inline-flex;
    color: var(--vp-c-text-3);
    transition: transform 0.2s ease, color 0.2s ease;
}

.home-section-arrow svg {
    width: 14px;
    height: 14px;
}

.home-section-links a:hover {
    color: var(--vp-c-brand-1);
}

.home-section-links a:hover .home-section-arrow {
    color: var(--vp-c-brand-1);
    transform: translateX(3px);
}

.home-section-links a:focus-visible {
    border-radius: 4px;
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
    .home-section,
    .home-section-links a,
    .home-section-arrow {
        transition: none;
    }

    .home-section:hover,
    .home-section-links a:hover .home-section-arrow {
        transform: none;
    }
}
</style>
