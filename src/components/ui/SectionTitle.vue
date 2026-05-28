<script setup>
defineProps({
  number: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <div class="section-title reveal">
    <span class="section-number">{{ number }}</span>
    <h2 class="section-heading">{{ title }}</h2>
    <div class="section-line"></div>
  </div>
</template>

<style scoped>
.section-title {
  position: relative;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
}

.section-number {
  position: absolute;
  top: -0.5em;
  left: -0.05em;
  font-family: var(--font-display);
  font-size: 8rem;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.06);
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

.section-heading {
  font-size: 2.8rem;
  font-weight: 900;
  position: relative;
  z-index: 1;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-line {
  width: 80px;
  height: 4px;
  margin-top: var(--space-sm);
  background: linear-gradient(90deg, var(--accent-magenta), var(--accent-yellow));
  border-radius: 2px;
}
</style>
