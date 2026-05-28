<script setup>
defineProps({
  video: { type: Object, required: true },
})

defineEmits(['open-lightbox'])
</script>

<template>
  <div
    class="video-card reveal"
    @click="$emit('open-lightbox', video)"
    role="button"
    tabindex="0"
    :aria-label="`播放 ${video.title}`"
    @keydown.enter="$emit('open-lightbox', video)"
    @keydown.space.prevent="$emit('open-lightbox', video)"
  >
    <div class="card-thumb">
      <img :src="video.thumbnail" :alt="video.title" loading="lazy" />
      <div class="card-overlay">
        <div class="play-icon">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="23" stroke="white" stroke-width="2" />
            <path d="M19 16L33 24L19 32V16Z" fill="white" />
          </svg>
        </div>
        <span class="card-category">{{ video.category }}</span>
      </div>
    </div>
    <div class="card-info">
      <h3 class="card-title">{{ video.title }}</h3>
      <p class="card-desc">{{ video.description }}</p>
    </div>
  </div>
</template>

<style scoped>
.video-card {
  break-inside: avoid;
  margin-bottom: var(--space-md);
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-card);
  cursor: pointer;
  transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s var(--ease-out-expo);
}

.video-card:hover,
.video-card:focus-visible {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(0, 229, 255, 0.15), 0 0 30px rgba(123, 47, 247, 0.1);
}

.card-thumb {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--bg-secondary);
}

.card-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease-out-expo);
}

.video-card:hover .card-thumb img {
  transform: scale(1.05);
}

.card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  background: rgba(5, 5, 16, 0.6);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.video-card:hover .card-overlay {
  opacity: 1;
}

.play-icon svg {
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.5));
}

.card-category {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-cyan);
  background: rgba(0, 0, 0, 0.6);
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
  border: 1px solid rgba(0, 229, 255, 0.3);
}

.card-info {
  padding: var(--space-sm);
}

.card-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.card-desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
