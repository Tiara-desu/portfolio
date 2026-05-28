<script setup>
import { watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  story: { type: Object, default: null },
})

const emit = defineEmits(['close'])

function close() {
  emit('close')
}

function onKeydown(e) {
  if (e.key === 'Escape') close()
}

watch(
  () => props.story,
  (val) => {
    document.body.style.overflow = val ? 'hidden' : ''
  }
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="reader">
      <div v-if="story" class="reader-overlay">
        <div class="reader-header">
          <button class="reader-back" @click="close" aria-label="返回">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            返回
          </button>
          <span class="reader-category">{{ story.category }}</span>
        </div>

        <div class="reader-scroll">
          <article class="reader-content">
            <h1 class="reader-title">{{ story.title }}</h1>
            <div class="reader-body">
              <p v-for="(para, i) in story.content.split('\n').filter(p => p.trim())" :key="i">
                {{ para }}
              </p>
            </div>
            <div class="reader-end">— END —</div>
          </article>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.reader-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: #0a0a14;
  display: flex;
  flex-direction: column;
}

.reader-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-md);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  flex-shrink: 0;
}

.reader-back {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.9rem;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.reader-back:hover {
  color: var(--accent-cyan);
}

.reader-category {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-purple);
  background: rgba(123, 47, 247, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
}

.reader-scroll {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-lg) var(--space-md);
}

.reader-content {
  max-width: 680px;
  margin: 0 auto;
}

.reader-title {
  font-size: 2rem;
  font-weight: 900;
  color: var(--text-primary);
  text-align: center;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.reader-body {
  font-size: 1.1rem;
  line-height: 2;
  color: var(--text-secondary);
  letter-spacing: 0.02em;
}

.reader-body p {
  text-indent: 2em;
  margin-bottom: 1em;
}

.reader-end {
  text-align: center;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.85rem;
  letter-spacing: 0.3em;
  margin-top: var(--space-xl);
  padding-top: var(--space-md);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

/* Transition */
.reader-enter-active,
.reader-leave-active {
  transition: opacity 0.4s ease;
}
.reader-enter-from,
.reader-leave-to {
  opacity: 0;
}
.reader-enter-active .reader-content,
.reader-leave-active .reader-content {
  transition: transform 0.4s var(--ease-out-expo), opacity 0.4s ease;
}
.reader-enter-from .reader-content,
.reader-leave-to .reader-content {
  transform: translateY(30px);
  opacity: 0;
}
</style>
