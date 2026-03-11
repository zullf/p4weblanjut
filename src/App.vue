<script setup>
import ThemeTitle from "./components/ThemeTitle.vue";
import ThemeToggleButton from "./components/ThemeToggleButton.vue";
import LanguageSelector from "./components/LanguageSelector.vue";
import PreferenceSummary from "./components/PreferenceSummary.vue";
import PreferencePreview from "./components/PreferencePreview.vue";
</script>

<template>
  <main class="app-container">
    <ThemeTitle />

    <section class="controls">
      <ThemeToggleButton />
      <LanguageSelector />
    </section>

    <PreferenceSummary />
    <PreferencePreview />
  </main>
</template>

<style scoped>
.app-container {
  max-width: 640px;
  margin: 2rem auto;
  padding: 1.5rem;
  border-radius: 16px;
  border: 1px solid #e4e4e7;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  background-color: #f9fafb;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}
</style>
