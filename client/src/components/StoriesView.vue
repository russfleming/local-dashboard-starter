<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { AgGridVue } from 'ag-grid-vue3';
import type { ColDef } from 'ag-grid-community';
import type { Story } from '@myapp/common';
import { getStories } from '../services/api';

const rows = ref<Story[]>([]);
const error = ref('');
const loading = ref(true);
const columns: ColDef<Story>[] = [
  { field: 'title', flex: 2, minWidth: 220, sortable: true, filter: true },
  { field: 'category', flex: 1, minWidth: 130, sortable: true, filter: true },
  { field: 'date', minWidth: 130, sortable: true, filter: true },
  { field: 'views', minWidth: 120, sortable: true, filter: 'agNumberColumnFilter' },
  { field: 'rating', minWidth: 110, sortable: true, filter: 'agNumberColumnFilter' }
];

async function load() {
  loading.value = true;
  error.value = '';
  try { rows.value = await getStories(); }
  catch (e) { error.value = e instanceof Error ? e.message : 'Unable to load stories'; }
  finally { loading.value = false; }
}

onMounted(load);
</script>

<template>
  <section>
    <div class="section-heading">
      <div><h2>Stories</h2><p>Sortable and filterable sample data grid.</p></div>
      <button class="secondary-button" @click="load">Refresh</button>
    </div>
    <p v-if="loading" class="muted">Loading stories…</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <div v-else class="grid-shell">
      <AgGridVue class="ag-theme-quartz dashboard-grid" :rowData="rows" :columnDefs="columns" />
    </div>
  </section>
</template>
