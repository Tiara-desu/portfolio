<script setup>
import { watch, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps({
  video: { type: Object, default: null },
})

const emit = defineEmits(['close'])

function close() {
  emit('close')
}

function onKeydown(e) {
  if (e.key === 'Escape') close()
}

const isDirectVideo = computed(() => {
  if (!props.video?.videoUrl) return false
  return /\.(mp4|webm|ogg|mov|m4v)(\?|$)/i.test(props.video.videoUrl)
})

const isEmbeddable = computed(() => {
  if (!props.video?.videoUrl) return false
  const url = props.video.videoUrl
  return /(youtube\.com|youtu\.be|bilibili\.com)/i.test(url)
})

function openExternal() {
  if (props.video?.videoUrl) {
    window.open(props.video.videoUrl, '_blank')
  }
}

watch(
  () => props.video,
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
    <Transition name="lightbox">
      <div v-if="video" class="lightbox-overlay" @click.self="close">
        <button class="lightbox-close" @click="close" aria-label="关闭">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <line x1="8" y1="8" x2="24" y2="24" stroke="white" stroke-width="2" stroke-linecap="round" />
            <line x1="24" y1="8" x2="8" y2="24" stroke="white" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
        <div class="lightbox-content" @click.stop>
          <!-- 直链视频 -->
          <video
            v-if="isDirectVideo"
            :src="video.videoUrl"
            controls
            autoplay
            playsinline
            class="lightbox-video"
          ></video>

          <!-- 可嵌入平台 -->
          <div v-else-if="isEmbeddable" class="lightbox-iframe-wrap">
            <iframe
              :src="video.videoUrl"
              class="lightbox-iframe"
              allowfullscreen
              allow="autoplay"
            ></iframe>
          </div>

          <!-- 外部链接（抖音等） -->
          <div v-else class="lightbox-external">
            <div class="external-thumb">
              <img :src="video.thumbnail" :alt="video.title" />
              <div class="external-play-icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="30" stroke="white" stroke-width="2" />
                  <path d="M25 20L46 32L25 44V20Z" fill="white" />
                </svg>
              </div>
            </div>
            <p class="external-hint">该视频托管在外部平台，点击下方按钮跳转观看</p>
            <button class="external-btn" @click="openExternal">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M14 10V14C14 14.53 13.79 15 13.41 15.41C13.03 15.82 12.56 16 12 16H4C3.45 16 2.98 15.82 2.59 15.41C2.2 15 2 14.53 2 14V6C2 5.47 2.2 5 2.59 4.59C2.98 4.18 3.45 4 4 4H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M11 2H16V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9 9L16 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              在外部平台观看
            </button>
          </div>

          <div class="lightbox-info">
            <span class="lightbox-category">{{ video.category }}</span>
            <h3 class="lightbox-title">{{ video.title }}</h3>
            <p class="lightbox-desc">{{ video.description }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(5, 5, 16, 0.95);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md);
}

.lightbox-close {
  position: absolute;
  top: var(--space-md);
  right: var(--space-md);
  z-index: 10;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  transition: background 0.2s;
}

.lightbox-close:hover {
  background: rgba(255, 255, 255, 0.15);
}

.lightbox-close svg line {
  transition: stroke 0.2s;
}

.lightbox-close:hover svg line {
  stroke: var(--accent-magenta);
}

.lightbox-content {
  max-width: 1000px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.lightbox-video {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  background: #000;
  outline: none;
}

/* 可嵌入 iframe */
.lightbox-iframe-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  background: #000;
}

.lightbox-iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* 外部链接样式 */
.lightbox-external {
  text-align: center;
}

.external-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-secondary);
}

.external-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.external-play-icon {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
  cursor: pointer;
  transition: background 0.3s;
}

.external-play-icon:hover {
  background: rgba(0, 0, 0, 0.6);
}

.external-play-icon svg {
  transition: transform 0.3s var(--ease-out-expo);
}

.external-play-icon:hover svg {
  transform: scale(1.1);
}

.external-hint {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin: var(--space-md) 0 var(--space-sm);
}

.external-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--accent-cyan);
  padding: 0.7rem 1.8rem;
  border: 1px solid var(--accent-cyan);
  border-radius: 100px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.external-btn:hover {
  background: rgba(0, 229, 255, 0.1);
  box-shadow: 0 0 25px rgba(0, 229, 255, 0.25);
  transform: translateY(-2px);
}

.lightbox-info {
  padding: var(--space-md) 0;
}

.lightbox-category {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.lightbox-title {
  font-size: 1.6rem;
  font-weight: 900;
  margin: var(--space-xs) 0;
  color: var(--text-primary);
}

.lightbox-desc {
  color: var(--text-secondary);
  line-height: 1.7;
}

/* Transition */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}
.lightbox-enter-active .lightbox-content,
.lightbox-leave-active .lightbox-content {
  transition: transform 0.3s var(--ease-out-expo), opacity 0.3s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
.lightbox-enter-from .lightbox-content,
.lightbox-leave-to .lightbox-content {
  transform: scale(0.92);
  opacity: 0;
}
</style>
