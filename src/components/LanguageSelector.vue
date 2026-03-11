<script setup>
import { ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { usePreferenceStore } from "../stores/preference";

const preferenceStore = usePreferenceStore();
const { language } = storeToRefs(preferenceStore);

const selectedLanguage = ref(language.value);

watch(
  language,
  (newVal) => {
    selectedLanguage.value = newVal;
  },
  { immediate: true }
);

const handleChange = () => {
  preferenceStore.changeLanguage(selectedLanguage.value);
};
</script>

<template>
  <div class="language-selector">
    <label for="language">Choose language:</label>
    <select id="language" v-model="selectedLanguage" @change="handleChange">
      <option value="en">English (en)</option>
      <option value="id">Indonesian (id)</option>
    </select>
  </div>
</template>

<style scoped>
.language-selector {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

label {
  font-weight: 500;
}

select {
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  border: 1px solid #d4d4d8;
}
</style>

