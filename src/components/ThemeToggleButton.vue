<script setup>
import { storeToRefs } from "pinia";
import { usePreferenceStore } from "../stores/preference";

const preferenceStore = usePreferenceStore();
const { theme } = storeToRefs(preferenceStore);

const handleToggle = () => {
  preferenceStore.toggleTheme();
};
</script>

<template>
  <button class="toggle-btn" @click="handleToggle">
    Ganti Tema (sekarang: {{ theme }})
  </button>
</template>

<style scoped>
.toggle-btn {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: linear-gradient(135deg, #6366f1, #22c55e);
  color: white;
  font-weight: 600;
  transition: transform 0.1s ease, box-shadow 0.1s ease, opacity 0.15s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}

.toggle-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.2);
}

.toggle-btn:active {
  transform: translateY(0);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.2);
}
</style>

