<script setup>
import { storeToRefs } from "pinia";
import { usePreferenceStore } from "../stores/preference";

const preferenceStore = usePreferenceStore();
const { theme, language } = storeToRefs(preferenceStore);
</script>

<template>
  <header>
    <h1>Preference Center</h1>
    <p>
      Tema saat ini: <strong>{{ theme }}</strong> |
      Bahasa: <strong>{{ language }}</strong>
    </p>
  </header>
</template>

<style scoped>
header {
  margin-bottom: 1rem;
}

h1 {
  margin: 0;
  font-size: 1.8rem;
}

p {
  margin: 0.25rem 0 0;
  color: #555;
}
</style>

