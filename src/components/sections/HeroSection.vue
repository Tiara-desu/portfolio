<script setup>
import { ref, onMounted } from 'vue'
import GlitchText from '../ui/GlitchText.vue'
import ScrollIndicator from '../ui/ScrollIndicator.vue'
import ParticleBg from '../ui/ParticleBg.vue'

const blobStyle = ref({})

function updateBlob(e) {
  const x = (e.clientX / window.innerWidth - 0.5) * 30
  const y = (e.clientY / window.innerHeight - 0.5) * 30
  blobStyle.value = {
    transform: `translate(${x}px, ${y}px)`,
  }
}

onMounted(() => {
  window.addEventListener('mousemove', updateBlob, { passive: true })
})
</script>

<template>
  <section id="hero" data-section="hero" class="hero">
    <ParticleBg />

    <div class="hero-blob" :style="blobStyle"></div>
    <div class="hero-blob-secondary" :style="blobStyle"></div>

    <div class="hero-content">
      <div class="hero-label reveal">VIDEO EDITOR & COLORIST</div>
      <GlitchText
        tag="h1"
        text="创造视觉故事"
        class="hero-title reveal"
      />
      <p class="hero-subtitle reveal">
        每一次剪辑，都是一次重塑世界的旅程。<br />
        用镜头语言，讲述品牌与灵魂的故事。
      </p>
    </div>

    <ScrollIndicator />
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-blob {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(123, 47, 247, 0.15), transparent 70%);
  top: -200px;
  right: -200px;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  transition: transform 0.8s var(--ease-out-expo);
}

.hero-blob-secondary {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 229, 255, 0.1), transparent 70%);
  bottom: -150px;
  left: -150px;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  transition: transform 1.2s var(--ease-out-expo);
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 0 var(--space-md);
  max-width: 900px;
}

.hero-label {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--accent-cyan);
  letter-spacing: 0.3em;
  margin-bottom: var(--space-md);
  text-transform: uppercase;
}

.hero-title {
  font-size: 6rem;
  color: var(--text-primary);
  margin-bottom: var(--space-md);
  line-height: 1;
}

.hero-subtitle {
  font-size: 1.15rem;
  color: var(--text-secondary);
  font-weight: 400;
  line-height: 1.9;
  max-width: 500px;
  margin: 0 auto;
}
</style>
