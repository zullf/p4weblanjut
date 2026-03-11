<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { usePreferenceStore } from "../stores/preference";

const preferenceStore = usePreferenceStore();
const { theme, language } = storeToRefs(preferenceStore);

const previewClass = computed(() => {
  return ["preview", theme.value === "dark" ? "preview-dark" : "preview-light"];
});

const previewText = computed(() => {
  if (language.value === "id") {
    return "This is a simple preview in Indonesian (id).";
  }
  return "This is a simple preview in English (en).";
});
</script>

<template>
  <section :class="previewClass">
    <h3>Pratinjau Tampilan</h3>
    <p>{{ previewText }}</p>
    <p class="meta">
      Tema: <strong>{{ theme }}</strong> | Bahasa:
      <strong>{{ language }}</strong>
    </p>
  </section>
</template>

<style scoped>
.preview {
  margin-top: 1.5rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  border: 1px solid #e4e4e7;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.preview-light {
  background-color: #ffffff;
  color: #111827;
}

.preview-dark {
  background-color: #111827;
  color: #e5e7eb;
}

h3 {
  margin-top: 0;
}

.meta {
  margin-top: 0.75rem;
  font-size: 0.9rem;
  opacity: 0.9;
}
</style>

