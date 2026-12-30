<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { Summary } from '@myapp/common';
import StoriesView from './components/StoriesView.vue';
import TrendsView from './components/TrendsView.vue';
import { getSummary } from './services/api';

type Tab = 'summary' | 'trends' | 'stories';
const activeTab = ref<Tab>('summary');
const summary = ref<Summary | null>(null);
const summaryError = ref('');

onMounted(async () => {
  try { summary.value = await getSummary(); }
  catch (e) { summaryError.value = e instanceof Error ? e.message : 'Unable to load summary'; }
});
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div><span class="eyebrow">LOCAL APPLICATION</span><h1>My Dashboard</h1></div>
      <span class="local-indicator"><span></span> Running on this laptop</span>
    </header>

    <nav class="tabs" aria-label="Dashboard sections">
      <button :class="{ active: activeTab === 'summary' }" @click="activeTab = 'summary'">Summary</button>
      <button :class="{ active: activeTab === 'trends' }" @click="activeTab = 'trends'">Trends</button>
      <button :class="{ active: activeTab === 'stories' }" @click="activeTab = 'stories'">Stories</button>
    </nav>

    <main class="content">
      <section v-if="activeTab === 'summary'">
        <div class="section-heading"><div><h2>Summary</h2><p>A starting point for your existing data and analysis.</p></div></div>
        <p v-if="summaryError" class="error">{{ summaryError }}</p>
        <div v-else-if="summary" class="metric-grid">
          <article class="metric-card"><span>Total stories</span><strong>{{ summary.totalStories.toLocaleString() }}</strong></article>
          <article class="metric-card"><span>Total views</span><strong>{{ summary.totalViews.toLocaleString() }}</strong></article>
          <article class="metric-card"><span>Average rating</span><strong>{{ summary.averageRating.toFixed(2) }}</strong></article>
        </div>
        <p v-else class="muted">Loading summary…</p>
        <div class="getting-started"><h3>Getting started</h3><p>This starter project returns sample data from Fastify. Replace the sample data in <code>server/src/routes/dashboard.ts</code> with calls to your existing data-processing modules. Shared interfaces live in <code>common/src</code>.</p></div>
      </section>
      <TrendsView v-else-if="activeTab === 'trends'" />
      <StoriesView v-else />
    </main>
    <footer>Vue 3 · Vite · Fastify · TypeScript</footer>
  </div>
</template>
