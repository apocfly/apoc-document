<script setup lang="ts">
import {withBase} from 'vitepress'
import {data as updates} from '../homeUpdates.data'
</script>

<template>
    <section v-if="updates.length" class="home-updates" aria-labelledby="home-updates-title">
        <div class="home-updates-head">
            <h2 id="home-updates-title">最近更新</h2>
        </div>

        <ol class="home-updates-list">
            <li v-for="update in updates" :key="`${update.url}-${update.date}`">
                <a :href="withBase(update.url)" class="home-update-link">
                    <time class="home-update-date" :datetime="update.date">
                        {{ update.date.replace(/-/g, '.') }}
                    </time>
                    <span class="home-update-content">
                        <span class="home-update-title">{{ update.title }}</span>
                        <span class="home-update-description">{{ update.description }}</span>
                    </span>
                    <span class="home-update-arrow" aria-hidden="true">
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
        </ol>
    </section>
</template>

<style scoped>
.home-updates {
    margin-top: 56px;
}

.home-updates-head {
    margin-bottom: 20px;
}

.home-updates-head h2 {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.4;
}

.home-updates-head p {
    margin: 8px 0 0;
    color: var(--vp-c-text-2);
    font-size: 15px;
    line-height: 1.6;
}

.home-updates-list {
    margin: 0;
    padding: 0;
    list-style: none;
    overflow: hidden;
    border: 1px solid var(--vp-c-divider);
    border-radius: 14px;
    background-color: var(--vp-c-bg-soft);
}

.home-updates-list li {
    margin: 0;
    padding: 0;
}

.home-updates-list li + li {
    border-top: 1px solid var(--vp-c-divider);
}

.home-update-link {
    display: grid;
    grid-template-columns: 92px minmax(0, 1fr) auto;
    align-items: center;
    gap: 24px;
    padding: 18px 24px;
    color: inherit;
    text-decoration: none;
    transition: background-color 0.2s ease;
}

.home-update-link:hover {
    background-color: var(--vp-c-bg-alt);
}

.home-update-link:focus-visible {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: -2px;
}

.home-update-date {
    color: var(--vp-c-brand-1);
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.02em;
    white-space: nowrap;
}

.home-update-content {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.home-update-title {
    color: var(--vp-c-text-1);
    font-size: 15px;
    font-weight: 600;
    line-height: 1.45;
    transition: color 0.2s ease;
}

.home-update-description {
    color: var(--vp-c-text-2);
    font-size: 14px;
    line-height: 1.6;
}

.home-update-arrow {
    display: inline-flex;
    color: var(--vp-c-text-3);
    transition: transform 0.2s ease, color 0.2s ease;
}

.home-update-arrow svg {
    width: 16px;
    height: 16px;
}

.home-update-link:hover .home-update-title,
.home-update-link:hover .home-update-arrow {
    color: var(--vp-c-brand-1);
}

.home-update-link:hover .home-update-arrow {
    transform: translateX(3px);
}

@media (max-width: 639px) {
    .home-updates {
        margin-top: 40px;
    }

    .home-update-link {
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 6px 16px;
        padding: 16px 18px;
    }

    .home-update-date {
        grid-column: 1;
        grid-row: 1;
    }

    .home-update-content {
        grid-column: 1;
        grid-row: 2;
    }

    .home-update-arrow {
        grid-column: 2;
        grid-row: 1 / span 2;
        align-self: center;
    }
}

@media (prefers-reduced-motion: reduce) {
    .home-update-link,
    .home-update-title,
    .home-update-arrow {
        transition: none;
    }

    .home-update-link:hover .home-update-arrow {
        transform: none;
    }
}
</style>
