<script setup>
import { ref, computed } from 'vue'
import SectionTitle from '../ui/SectionTitle.vue'
import StoryReader from './StoryReader.vue'
import { writings, writingCategories } from '../../data/writings.js'

const activeFilter = ref('全部')
const activeStory = ref(null)

const filteredWritings = computed(() => {
  if (activeFilter.value === '全部') return writings
  return writings.filter((w) => w.category === activeFilter.value)
})
</script>

<template>
  <section id="writings" data-section="writings" class="writings">
    <div class="container">
      <SectionTitle number="03" title="文字作品" />

      <div class="writings-filters reveal">
        <button
          v-for="cat in writingCategories"
          :key="cat"
          class="filter-btn"
          :class="{ active: activeFilter === cat }"
          @click="activeFilter = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="writings-grid">
        <div
          v-for="(writing, index) in filteredWritings"
          :key="writing.id"
          class="writing-card reveal"
          :style="{ '--stagger-index': index }"
          @click="activeStory = writing"
          role="button"
          tabindex="0"
          @keydown.enter="activeStory = writing"
          @keydown.space.prevent="activeStory = writing"
        >
          <div class="card-cover">
            <img v-if="writing.cover" :src="writing.cover" :alt="writing.title" />
            <div v-else class="card-cover-placeholder">
              <span>📖</span>
            </div>
            <div class="card-cover-overlay">
              <span class="read-label">开始阅读</span>
            </div>
          </div>
          <div class="card-meta">
            <span class="card-cat">{{ writing.category }}</span>
            <h3 class="card-name">{{ writing.title }}</h3>
            <p class="card-excerpt">{{ writing.excerpt }}</p>
          </div>
        </div>
      </div>

      <div v-if="filteredWritings.length === 0" class="empty-state reveal">
        <p>暂无该分类的作品，敬请期待。</p>
      </div>
    </div>

    <StoryReader :story="activeStory" @close="activeStory = null" />
  </section>
</template>

<style scoped>
.writings {
  padding: var(--space-xl) 0;
}

.writings-filters {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.filter-btn {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  padding: 0.55rem 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 100px;
  background: transparent;
  transition: all 0.3s ease;
  cursor: pointer;
}

.filter-btn:hover {
  color: var(--text-primary);
  border-color: rgba(255, 255, 255, 0.2);
}

.filter-btn.active {
  color: var(--accent-yellow);
  border-color: var(--accent-yellow);
  background: rgba(255, 214, 10, 0.08);
  box-shadow: 0 0 20px rgba(255, 214, 10, 0.15);
}

.writings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-md);
}

.writing-card {
  background: var(--bg-card);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s ease;
}

.writing-card:hover,
.writing-card:focus-visible {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(255, 214, 10, 0.1), 0 0 30px rgba(255, 214, 10, 0.05);
}

.card-cover {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: var(--bg-secondary);
}

.card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease-out-expo);
}

.writing-card:hover .card-cover img {
  transform: scale(1.05);
}

.card-cover-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  background: linear-gradient(135deg, rgba(255, 214, 10, 0.08), rgba(123, 47, 247, 0.08));
}

.card-cover-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(5, 5, 16, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.writing-card:hover .card-cover-overlay {
  opacity: 1;
}

.read-label {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--accent-yellow);
  border: 1px solid var(--accent-yellow);
  padding: 0.5rem 1.5rem;
  border-radius: 100px;
}

.card-meta {
  padding: var(--space-sm);
}

.card-cat {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--accent-yellow);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.card-name {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0.3rem 0;
}

.card-excerpt {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.empty-state {
  text-align: center;
  padding: var(--space-xl) 0;
  color: var(--text-muted);
}
</style>
