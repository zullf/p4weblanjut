<script setup>
import { storeToRefs } from "pinia";
import { usePreferenceStore } from "../stores/preference";

const preferenceStore = usePreferenceStore();
const { theme, language } = storeToRefs(preferenceStore);

const handleReset = () => {
  preferenceStore.resetPreferences();
};
</script>

<template>
  <section class="summary">
    <h2>Ringkasan Preferensi</h2>
    <ul>
      <li><strong>Tema</strong>: {{ theme }}</li>
      <li><strong>Bahasa</strong>: {{ language }}</li>
    </ul>
    <button class="reset-btn" @click="handleReset">Reset ke Default</button>
  </section>
</template>

<style scoped>
.summary {
  margin-top: 1.5rem;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e4e4e7;
  background-color: #fafafa;
}

h2 {
  margin: 0 0 0.5rem;
}

ul {
  margin: 0 0 0.75rem;
  padding-left: 1.25rem;
}

.reset-btn {
  padding: 0.4rem 0.9rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background-color: #ef4444;
  color: white;
  font-weight: 600;
  transition: background-color 0.15s ease, transform 0.1s ease;
}

.reset-btn:hover {
  background-color: #dc2626;
  transform: translateY(-1px);
}

.reset-btn:active {
  transform: translateY(0);
}
</style>

