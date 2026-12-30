<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue';
import * as echarts from 'echarts';
import type { ECharts } from 'echarts';
import type { TrendPoint } from '@myapp/common';
import { getTrends } from '../services/api';

const chartElement = ref<HTMLDivElement | null>(null);
const error = ref('');
let chart: ECharts | undefined;
let resizeObserver: ResizeObserver | undefined;

async function draw() {
  try {
    const points: TrendPoint[] = await getTrends();
    await nextTick();
    if (!chartElement.value) return;
    chart ??= echarts.init(chartElement.value);
    chart.setOption({
      tooltip: { trigger: 'axis' },
      legend: { data: ['Views', 'Rating'] },
      grid: { left: 55, right: 55, top: 45, bottom: 35 },
      xAxis: { type: 'category', data: points.map(p => p.date), boundaryGap: false },
      yAxis: [
        { type: 'value', name: 'Views', position: 'left' },
        { type: 'value', name: 'Rating', position: 'right', min: 0, max: 5 }
      ],
      series: [
        { name: 'Views', type: 'line', smooth: true, data: points.map(p => p.views), yAxisIndex: 0 },
        { name: 'Rating', type: 'line', smooth: true, data: points.map(p => p.rating), yAxisIndex: 1 }
      ]
    });
  } catch (e) { error.value = e instanceof Error ? e.message : 'Unable to load trend data'; }
}

onMounted(() => {
  void draw();
  if (chartElement.value) {
    resizeObserver = new ResizeObserver(() => chart?.resize());
    resizeObserver.observe(chartElement.value);
  }
});
onBeforeUnmount(() => { resizeObserver?.disconnect(); chart?.dispose(); chart = undefined; });
</script>

<template>
  <section>
    <h2>Trends</h2>
    <p>Example ECharts line chart with separate scales for views and rating.</p>
    <p v-if="error" class="error">{{ error }}</p>
    <div ref="chartElement" class="chart"></div>
  </section>
</template>
