<script setup>
import { useSmoothScroll } from '../../composables/useSmoothScroll.js'

const { scrollTo } = useSmoothScroll()
</script>

<template>
  <footer class="app-footer">
    <div class="container footer-inner">
      <div class="footer-top">
        <a href="#hero" class="footer-logo" @click.prevent="scrollTo('#hero')">
          <span class="logo-icon">&#9654;</span>
          VIDEO
        </a>
        <div class="footer-links">
          <a href="#portfolio" @click.prevent="scrollTo('#portfolio')">作品</a>
          <a href="#about" @click.prevent="scrollTo('#about')">关于</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">&copy; {{ new Date().getFullYear() }} 张导. All rights reserved.</p>
        <p class="footer-tagline">每一个镜头，都是一段故事。</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  padding: var(--space-lg) 0 var(--space-md);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  background: var(--bg-secondary);
}

.footer-inner {
  text-align: center;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-logo {
  font-family: var(--font-mono);
  font-weight: 700;
  letter-spacing: 0.15em;
  color: var(--text-primary);
}

.footer-logo .logo-icon {
  color: var(--accent-cyan);
  margin-right: 0.5rem;
}

.footer-links {
  display: flex;
  gap: var(--space-md);
}

.footer-links a {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.footer-links a:hover {
  color: var(--accent-cyan);
}

.footer-bottom {
  color: var(--text-muted);
  font-size: 0.85rem;
}

.footer-tagline {
  margin-top: 0.3rem;
  font-size: 0.8rem;
  color: var(--text-muted);
}
</style>
