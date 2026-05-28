<script setup>
import { useSmoothScroll } from '../../composables/useSmoothScroll.js'

const { scrollTo } = useSmoothScroll()

function handleClick() {
  scrollTo('#portfolio')
}
</script>

<template>
  <button class="scroll-indicator" @click="handleClick" aria-label="向下滚动">
    <span class="scroll-text">滚动探索</span>
    <div class="scroll-mouse">
      <div class="scroll-dot"></div>
    </div>
  </button>
</template>

<style scoped>
.scroll-indicator {
  position: absolute;
  bottom: var(--space-lg);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  cursor: pointer;
  z-index: 10;
}

.scroll-text {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.scroll-mouse {
  width: 26px;
  height: 42px;
  border: 2px solid var(--text-secondary);
  border-radius: 13px;
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.scroll-dot {
  width: 5px;
  height: 10px;
  background: var(--accent-cyan);
  border-radius: 3px;
  animation: bounce 1.6s ease-in-out infinite;
}
</style>
