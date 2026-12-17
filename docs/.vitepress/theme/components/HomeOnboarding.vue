<script setup lang="ts">
import { withBase } from 'vitepress'

interface OnboardingLink {
    text: string
    link: string
}

interface OnboardingStep {
    title: string
    description: string
    links: OnboardingLink[]
}

const steps: OnboardingStep[] = [
    {
        title: '阅读行为准则',
        description: '先了解平台规则与连飞要求，知道哪些事情可以做，哪些不能做。',
        links: [
            { text: '查看行为准则', link: '/general/coc' }
        ]
    },
    {
        title: '安装客户端与语音工具',
        description: '选择 ApocClient 或 Swift 连接服务器。使用 Swift 时还需安装 AudioClient。',
        links: [
            { text: 'ApocClient 安装', link: '/tutorial/apoc-client' },
            { text: 'Swift 安装', link: '/tutorial/swift' },
            { text: 'AudioClient 安装', link: '/tutorial/audio-client' }
        ]
    },
    {
        title: '提交飞行计划',
        description: '起飞前准备好飞行计划，确认航路和飞行信息无误。',
        links: [
            { text: '飞行计划提交', link: '/tutorial/flightplan' },
            { text: '航路查询', link: '/tutorial/route' }
        ]
    }
]
</script>

<template>
    <section id="first-visit" class="home-onboarding" aria-labelledby="home-onboarding-title">
        <div class="home-onboarding-head">
            <h2 id="home-onboarding-title">第一次来？从这里开始</h2>
        </div>

        <ol class="home-onboarding-steps">
            <li v-for="(step, index) in steps" :key="step.title" class="home-onboarding-step">
                <div class="home-onboarding-step-head">
                    <span class="home-onboarding-number" aria-hidden="true">{{ index + 1 }}</span>
                    <h3>{{ step.title }}</h3>
                </div>
                <p class="home-onboarding-description">{{ step.description }}</p>
                <div class="home-onboarding-links">
                    <a v-for="link in step.links" :key="link.link" :href="withBase(link.link)">
                        {{ link.text }}
                        <span class="home-onboarding-arrow" aria-hidden="true">
                            <svg
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <path d="M3 8h9" />
                                <path d="m8 4 4 4-4 4" />
                            </svg>
                        </span>
                    </a>
                </div>
            </li>
        </ol>
    </section>
</template>

<style scoped>
.home-onboarding {
    margin-top: 0.5rem;
    scroll-margin-top: calc(var(--vp-nav-height) + 24px);
}

.home-onboarding-head {
    margin-bottom: 24px;
}

.home-onboarding-head h2 {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.4;
}

.home-onboarding-steps {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    margin: 0;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--vp-c-divider);
    border-radius: 16px;
    background-image: linear-gradient(135deg, var(--vp-c-brand-soft), transparent 48%);
    background-color: var(--vp-c-bg-soft);
    list-style: none;
}

.home-onboarding-step {
    margin: 0;
    padding: 24px;
}

.home-onboarding-step + .home-onboarding-step {
    border-top: 1px solid var(--vp-c-divider);
}

.home-onboarding-step-head {
    display: flex;
    align-items: center;
    gap: 12px;
}

.home-onboarding-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: var(--vp-c-brand-1);
    color: var(--vp-c-bg);
    font-size: 14px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    line-height: 1;
}

.home-onboarding-step h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.4;
}

.home-onboarding-description {
    margin: 14px 0 0;
    color: var(--vp-c-text-2);
    font-size: 14px;
    line-height: 1.65;
}

.home-onboarding-links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: 14px;
}

.home-onboarding-links a {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 0;
    color: var(--vp-c-brand-1);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.5;
    text-decoration: none;
    transition: color 0.2s ease;
}

.home-onboarding-arrow {
    display: inline-flex;
    transition: transform 0.2s ease;
}

.home-onboarding-arrow svg {
    width: 14px;
    height: 14px;
}

.home-onboarding-links a:hover {
    color: var(--vp-c-brand-2);
}

.home-onboarding-links a:hover .home-onboarding-arrow {
    transform: translateX(3px);
}

.home-onboarding-links a:focus-visible {
    border-radius: 4px;
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 2px;
}

@media (min-width: 900px) {
    .home-onboarding-steps {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .home-onboarding-step + .home-onboarding-step {
        border-top: 0;
        border-left: 1px solid var(--vp-c-divider);
    }
}

@media (max-width: 639px) {
    .home-onboarding-head {
        margin-bottom: 20px;
    }

    .home-onboarding-step {
        padding: 20px 18px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .home-onboarding-links a,
    .home-onboarding-arrow {
        transition: none;
    }

    .home-onboarding-links a:hover .home-onboarding-arrow {
        transform: none;
    }
}
</style>
