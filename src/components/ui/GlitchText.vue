<script setup>
defineProps({
  tag: { type: String, default: 'h1' },
  text: { type: String, required: true },
})
</script>

<template>
  <component :is="tag" class="glitch-text" :data-text="text" :aria-label="text">
    {{ text }}
  </component>
</template>

<style scoped>
.glitch-text {
  position: relative;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.glitch-text::before,
.glitch-text::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.glitch-text::before {
  animation: glitch-1 3s infinite linear alternate-reverse;
  color: var(--accent-cyan);
  z-index: -1;
}

.glitch-text::after {
  animation: glitch-2 2.5s infinite linear alternate-reverse;
  color: var(--accent-magenta);
  z-index: -2;
}
</style>
