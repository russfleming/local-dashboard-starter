// import { createApp } from 'vue';
// import App from './App.vue';
// import './style.css';

// createApp(App).mount('#app');

import { createApp } from 'vue'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'

import './style.css'
import App from './App.vue'

// Register AG Grid Community modules
ModuleRegistry.registerModules([AllCommunityModule])

createApp(App).mount('#app')
