<script setup>
import { ref, computed } from 'vue'
import SectionTitle from '../ui/SectionTitle.vue'
import VideoCard from '../ui/VideoCard.vue'
import VideoLightbox from '../ui/VideoLightbox.vue'
import { portfolioItems, categories } from '../../data/portfolio.js'

const activeFilter = ref('全部')
const lightboxVideo = ref(null)

const filteredItems = computed(() => {
  if (activeFilter.value === '全部') return portfolioItems
  return portfolioItems.filter((item) => item.category === activeFilter.value)
})

function setFilter(cat) {
  activeFilter.value = cat
}

function openLightbox(video) {
  lightboxVideo.value = video
}

function closeLightbox() {
  lightboxVideo.value = null
}
</script>

<template>
  <section id="portfolio" data-section="portfolio" class="portfolio">
    <div class="container">
      <SectionTitle number="01" title="作品展示" />

      <div class="portfolio-filters reveal">
        <button
          v-for="cat in categories"
          :key="cat"
          class="filter-btn"
          :class="{ active: activeFilter === cat }"
          @click="setFilter(cat)"
        >
          {{ cat }}
        </button>
      </div>

      <div class="portfolio-masonry">
        <VideoCard
          v-for="(video, index) in filteredItems"
          :key="video.id"
          :video="video"
          :style="{ '--stagger-index': index }"
          @open-lightbox="openLightbox"
        />
      </div>

      <div v-if="filteredItems.length === 0" class="empty-state reveal">
        <p>暂无该分类的作品，敬请期待。</p>
      </div>
    </div>

    <VideoLightbox :video="lightboxVideo" @close="closeLightbox" />
  </section>
</template>

<style scoped>
.portfolio {
  padding: var(--space-xl) 0;
  position: relative;
}

.portfolio-filters {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
  flex-wrap: wrap;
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
  color: var(--accent-cyan);
  border-color: var(--accent-cyan);
  background: rgba(0, 229, 255, 0.08);
  box-shadow: 0 0 20px rgba(0, 229, 255, 0.15);
}

.portfolio-masonry {
  column-gap: var(--space-md);
}

.empty-state {
  text-align: center;
  padding: var(--space-xl) 0;
  color: var(--text-muted);
  font-size: 1.1rem;
}
</style>
